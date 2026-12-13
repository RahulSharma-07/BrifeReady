
import 'server-only';

import {
  encryptObject,
  decryptObject,
  type EncryptedData,
} from './encryption';

export interface ProjectSensitiveData {
  original_request: string;
  analysis_result: unknown;
  project_brief: unknown;
  deliverables: unknown[];
  client_questions: unknown[];
}

// Encrypt all sensitive project information together.
export function encryptProjectData(
  data: ProjectSensitiveData
): EncryptedData {
  return encryptObject(data);
}

// Decrypt the stored project information.
export function decryptProjectData(
  payload: EncryptedData
): ProjectSensitiveData {
  if (
    !payload ||
    typeof payload.encryptedData !== 'string' ||
    typeof payload.nonce !== 'string' ||
    typeof payload.authTag !== 'string'
  ) {
    throw new Error('Invalid encrypted project payload.');
  }

  const decrypted = decryptObject<ProjectSensitiveData>(payload);

  if (
    !decrypted ||
    typeof decrypted.original_request !== 'string' ||
    !Array.isArray(decrypted.deliverables) ||
    !Array.isArray(decrypted.client_questions)
  ) {
    throw new Error('Invalid decrypted project data.');
  }

  return decrypted;
}
