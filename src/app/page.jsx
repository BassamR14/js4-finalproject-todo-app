import AuthSwitcher from "@/components/AuthSwitcher";
import Image from "next/image";
import heroImage from "@/images/todo-app.webp";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function Home() {
  const user = await getCurrentUser();
  if (user) redirect("/todos");

  return (
    <main className="flex min-h-screen">
      <section className="flex w-full items-center justify-center p-6 md:w-1/2">
        <AuthSwitcher />
      </section>

      <section className="relative hidden md:block md:w-1/2">
        <Image
          src={heroImage}
          alt="Description of the image"
          fill
          priority
          sizes="50vw"
          className="object-cover"
        />
      </section>
    </main>
  );
}
