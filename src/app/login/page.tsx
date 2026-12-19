import AuthForm from '@/components/auth/AuthForm';

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string | string[] }>;
}) {
  const { error } = await searchParams;

  return (
    <AuthForm
      mode="login"
      verificationFailed={error === 'verification_failed'}
    />
  );
}
