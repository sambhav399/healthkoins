import AuthSignIn from '@/components/auth/AuthSignIn';
import ROUTES from '@/constants/ROUTES';

export const metadata = {
  title: ROUTES.SIGN_IN.title,
  description: ROUTES.SIGN_IN.description
};

export default function SignIn() {
  return <AuthSignIn />;
}
