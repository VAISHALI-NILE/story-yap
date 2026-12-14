import Illustration from "@/components/illustrations/Illustration";
import { ButtonLink } from "@/components/ui/Button";
import { Note } from "@/components/ui/Label";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-24 text-center">
      <Illustration name="cave" className="h-52 w-52" />
      <p className="label mt-6 text-terracotta">Error 404</p>
      <h1 className="mt-2 font-display text-5xl font-semibold">This page went into the cave.</h1>
      <p className="mt-4 text-lg text-brown">Like Amaterasu, it&apos;s hiding — or it never existed. Let&apos;s find you a story instead.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/random" prefetch={false}>Find me a story</ButtonLink>
        <ButtonLink href="/explore" variant="secondary">Explore</ButtonLink>
      </div>
      <Note className="mt-6 text-xl">no mirrors were harmed</Note>
    </div>
  );
}
