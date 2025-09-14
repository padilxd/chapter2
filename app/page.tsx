// app/about/page.tsx (Next.js 13+ dengan app router)
import Image from "next/image";

export default function AboutPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-900 p-6">
      <div className="max-w-xl bg-black shadow-lg rounded-2xl p-6 text-center">
        <Image
          src="/img/padilxdsong.png" 
          alt="Fadhill"
          width={180}
          height={180}
          className="mx-auto rounded-full shadow-md"
        />
        <h1 className="text-2xl font-bold mt-4">Hi, I’m Fadhill 👋</h1>
        <p className="mt-2 text-white">
          I’m a student who loves <span className="font-medium">futsal</span>,{" "}
          <span className="font-medium">listening to music</span>, and{" "}
          <span className="font-medium">playing games</span>.
        </p>
        <p className="mt-2 text-white">
          I don’t like rude people, and I always enjoy meeting new friends who
          are kind and fun.
        </p>
      </div>
    </main>
  );
}
