import Image from "next/image";
import { montserrat } from "@/lib/fonts";
import SignInForm from "./sign-in-form";

export default function SignInPage({ searchParams }: {
  searchParams: { token?: string; error?: string };
}) {
  return (
    <main className="relative min-h-screen bg-bottles bg-cover px-4 py-24">
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative mx-auto max-w-sm space-y-6 rounded-2xl bg-blue-950/90 p-8 text-white">
        <header className="flex flex-col items-center gap-4 text-center">
          <Image src="/logogaviotas.svg" alt="Bodega Al Este" width={100} height={50} />
          <h1 className={`${montserrat.className} text-xl font-medium`}>Ingresar a Bodega Al Este</h1>
        </header>
        <SignInForm
          token={typeof searchParams.token === "string" ? searchParams.token : undefined}
          invalidLink={searchParams.error === "INVALID_TOKEN"}
        />
      </div>
    </main>
  );
}
