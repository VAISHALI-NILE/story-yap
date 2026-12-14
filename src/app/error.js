"use client";
import { useEffect } from "react";
import Illustration from "@/components/illustrations/Illustration";
import { Button, ButtonLink } from "@/components/ui/Button";

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-24 text-center">
      <Illustration name="broken-bow" className="h-48 w-48" />
      <h1 className="mt-6 font-display text-4xl font-semibold">Something snapped.</h1>
      <p className="mt-3 text-lg text-sepia">We couldn&apos;t load this page. It&apos;s not you — please try again.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button onClick={() => reset()}>Try again</Button>
        <ButtonLink href="/" variant="secondary">Back home</ButtonLink>
      </div>
    </div>
  );
}
