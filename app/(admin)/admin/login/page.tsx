import Image from "next/image";
import { loginAdmin } from "@/actions/admin";

export default async function AdminLoginPage({ searchParams }: { searchParams?: Promise<{ error?: string }> }) {
  const params = await searchParams;

  return (
    <main className="grid min-h-screen place-items-center bg-[radial-gradient(circle_at_50%_0%,rgba(212,162,76,.2),transparent_28rem),#050505] px-4 py-16">
      <form action={loginAdmin} className="glass w-full max-w-md rounded p-8">
        <div className="mb-8 flex items-center gap-4">
          <span className="relative h-14 w-14 overflow-hidden rounded-full border border-gold/40">
            <Image src="/logos/buh-logo.png" alt="" fill sizes="56px" className="object-contain p-2" />
          </span>
          <div>
            <h1 className="font-editorial text-3xl font-bold">Admin Login</h1>
            <p className="text-xs uppercase tracking-[0.2em] text-gold">Bhagwati Uniform House</p>
          </div>
        </div>
        {params?.error ? <p className="mb-5 rounded border border-red-400/30 bg-red-500/10 p-3 text-sm text-red-200">Invalid email or password.</p> : null}
        <label className="grid gap-2 text-xs uppercase tracking-[0.16em] text-white/52">
          Email
          <input className="border-b border-white/25 bg-transparent py-3 text-base text-white outline-none focus:border-gold" name="email" type="email" required />
        </label>
        <label className="mt-6 grid gap-2 text-xs uppercase tracking-[0.16em] text-white/52">
          Password
          <input className="border-b border-white/25 bg-transparent py-3 text-base text-white outline-none focus:border-gold" name="password" type="password" required />
        </label>
        <button className="luxury-button mt-8 w-full">Sign In</button>
      </form>
    </main>
  );
}
