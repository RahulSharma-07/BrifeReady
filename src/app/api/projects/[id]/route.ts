
import { NextRequest, NextResponse } from 'next/server';
import { createClient, isSupabaseConfigured } from '@/lib/supabase/server';
import {
  encryptProjectData,
  decryptProjectData,
} from '@/lib/security/projectEncryption';
import type { EncryptedData } from '@/lib/security/encryption';
import { readJsonBody } from '@/lib/security/request';

const NOT_CONFIGURED = NextResponse.json(
  { error: 'Database not configured. Add Supabase credentials to .env.local.' },
  { status: 503 }
);

type RouteContext = {
  params: Promise<{ id: string }>;
};

// GET: Fetch one project and decrypt its sensitive information.
export async function GET(
  _req: NextRequest,
  { params }: RouteContext
) {
  if (!isSupabaseConfigured()) return NOT_CONFIGURED;

  try {
    const { id } = await params;
    const supabase = await createClient();

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('id', id)
      .eq('user_id', user.id)
      .single();

    if (error || !data) {
      return NextResponse.json(
        { error: 'Project not found' },
        { status: 404 }
      );
    }

    const sensitiveData = data.encrypted_payload
      ? decryptProjectData(data.encrypted_payload as EncryptedData)
      : {
          original_request: data.original_request,
          analysis_result: data.analysis_result,
          project_brief: data.project_brief,
          deliverables: data.deliverables ?? [],
          client_questions: data.client_questions ?? [],
        };

    return NextResponse.json({
      success: true,
      data: {
        id: data.id,
        user_id: data.user_id,
        project_title: data.project_title,
        ...sensitiveData,
        created_at: data.created_at,
        updated_at: data.updated_at,
      },
    });
  } catch (err) {
    console.error('[project GET] Error:', err);
    return NextResponse.json(
      { error: 'Failed to fetch project.' },
      { status: 500 }
    );
  }
}

// PATCH: Merge changes and save the complete project in encrypted form.

export async function PATCH(
  req: NextRequest,
  { params }: RouteContext
) {
  if (!isSupabaseConfigured()) return NOT_CONFIGURED;

  try {
    const { id } = await params;
    const supabase = await createClient();

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Fetch only the logged-in user's project.
    const { data: existing, error: fetchError } = await supabase
      .from('projects')
      .select('*')
      .eq('id', id)
      .eq('user_id', user.id)
      .single();

    if (fetchError || !existing) {
      return NextResponse.json(
        { error: 'Project not found' },
        { status: 404 }
      );
    }

    // Read and enforce the 1 MB request limit.
    const result = await readJsonBody(req);

    if (!result.success) {
      return NextResponse.json(
        { error: result.error },
        { status: result.status }
      );
    }

    const rawBody = result.data;

    if (
      !rawBody ||
      typeof rawBody !== 'object' ||
      Array.isArray(rawBody)
    ) {
      return NextResponse.json(
        { error: 'Invalid request body.' },
        { status: 400 }
      );
    }

    const body = rawBody as Record<string, unknown>;

    // Validate optional project title.
    if (
      body.project_title !== undefined &&
      (typeof body.project_title !== 'string' ||
        body.project_title.trim().length === 0 ||
        body.project_title.length > 120)
    ) {
      return NextResponse.json(
        { error: 'Project title must be between 1 and 120 characters.' },
        { status: 400 }
      );
    }

    // Validate project brief.
    if (
      body.project_brief !== undefined &&
      body.project_brief !== null &&
      (typeof body.project_brief !== 'object' ||
        Array.isArray(body.project_brief))
    ) {
      return NextResponse.json(
        { error: 'Invalid project brief.' },
        { status: 400 }
      );
    }

    // Validate arrays.
    if (
      body.deliverables !== undefined &&
      !Array.isArray(body.deliverables)
    ) {
      return NextResponse.json(
        { error: 'Deliverables must be an array.' },
        { status: 400 }
      );
    }

    if (
      body.client_questions !== undefined &&
      !Array.isArray(body.client_questions)
    ) {
      return NextResponse.json(
        { error: 'Client questions must be an array.' },
        { status: 400 }
      );
    }

    // Decrypt current data, or support legacy plaintext records.
    const currentData = existing.encrypted_payload
      ? decryptProjectData(existing.encrypted_payload as EncryptedData)
      : {
          original_request: existing.original_request,
          analysis_result: existing.analysis_result,
          project_brief: existing.project_brief,
          deliverables: existing.deliverables ?? [],
          client_questions: existing.client_questions ?? [],
        };

    const updatedData = {
      original_request: currentData.original_request,
      analysis_result: currentData.analysis_result,
      project_brief:
        body.project_brief !== undefined
          ? body.project_brief
          : currentData.project_brief,
      deliverables:
        body.deliverables !== undefined
          ? body.deliverables
          : currentData.deliverables,
      client_questions:
        body.client_questions !== undefined
          ? body.client_questions
          : currentData.client_questions,
    };

    // Encrypt before saving.
    const encryptedPayload = encryptProjectData(updatedData);

    const { data, error } = await supabase
      .from('projects')
      .update({
        ...(body.project_title !== undefined && {
          project_title: body.project_title,
        }),
        encrypted_payload: encryptedPayload,
        original_request: '',
        analysis_result: null,
        project_brief: null,
        deliverables: [],
        client_questions: [],
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .eq('user_id', user.id)
      .select('id, user_id, project_title, created_at, updated_at')
      .single();

    if (error) throw error;

    return NextResponse.json({
      success: true,
      data: {
        ...data,
        ...updatedData,
      },
    });
  } catch (err) {
    console.error('[project PATCH] Error:', err);

    return NextResponse.json(
      { error: 'Failed to update project.' },
      { status: 500 }
    );
  }
}


// DELETE: Delete only the logged-in user's project.
export async function DELETE(
  _req: NextRequest,
  { params }: RouteContext
) {
  if (!isSupabaseConfigured()) return NOT_CONFIGURED;

  try {
    const { id } = await params;
    const supabase = await createClient();

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { error } = await supabase
      .from('projects')
      .delete()
      .eq('id', id)
      .eq('user_id', user.id);

    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('[project DELETE] Error:', err);
    return NextResponse.json(
      { error: 'Failed to delete project.' },
      { status: 500 }
    );
  }
}
