import AuthSignUp from '@/components/auth/AuthSignUp';
import ROUTES from '@/constants/ROUTES';

export const metadata = {
  title: ROUTES.SIGN_UP.title,
  description: ROUTES.SIGN_UP.description
};

export default function SignUp() {
  return <AuthSignUp />;
}
