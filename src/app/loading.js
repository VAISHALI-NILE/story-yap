import Illustration from "@/components/illustrations/Illustration";

export default function Loading() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3" role="status">
      <Illustration name="scroll" className="h-24 w-24" />
      <p className="font-gloss text-2xl text-sepia">Turning the page…</p>
    </div>
  );
}
