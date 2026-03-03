import LoginForm from '../features/login/LoginForm';

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow">
        <div className="text-center space-y-2 mb-6">
          <div className="text-sm font-semibold tracking-wide text-blue-600">Portal Prototype</div>
          <h1 className="text-2xl font-semibold">欢迎登录</h1>
          <p className="text-sm text-neutral-600">使用演示账号体验新的门户登录流程。</p>
        </div>
        <LoginForm />
      </div>
    </main>
  );
}
