import LoginForm from "@/components/auth/login-form";

export default function LoginPage() {

  return (

    <div

      className="
      min-h-screen
      flex
      items-center
      justify-center
      px-4
      bg-slate-100
      dark:bg-slate-950
      transition-colors
      duration-300
      "

    >

      <LoginForm />

    </div>

  );

}