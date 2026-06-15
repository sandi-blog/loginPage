import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 px-4 py-10 text-zinc-950 dark:bg-black dark:text-zinc-50">
      <div className="mx-auto w-full max-w-md rounded-3xl border border-zinc-200/80 bg-white px-8 py-10 shadow-xl shadow-zinc-900/5 dark:border-zinc-800/70 dark:bg-zinc-950">
        <div className="space-y-3 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-primary">
            Login
          </p>
          <h1 className="text-3xl font-semibold">Masuk ke akun Anda</h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Masukkan email dan kata sandi untuk melanjutkan.
          </p>
        </div>

        <form className="mt-10 space-y-6">
          <div className="space-y-2">
            <label
              htmlFor="email"
              className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              Email
            </label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="nama@contoh.com"
              required
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="password"
              className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              Password
            </label>
            <Input
              id="password"
              name="password"
              type="password"
              placeholder="••••••••"
              required
            />
          </div>

          <Button type="submit" className="w-full">
            Masuk
          </Button>
        </form>

        <div className="mt-5 flex items-center justify-between text-sm text-zinc-600 dark:text-zinc-400">
          <a href="#" className="hover:text-zinc-950 dark:hover:text-white">
            Lupa password?
          </a>
          <a href="#" className="font-semibold text-primary hover:underline">
            Buat akun baru
          </a>
        </div>
      </div>
    </div>
  );
}
