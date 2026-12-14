import Illustration from "@/components/illustrations/Illustration";

export default function Loading() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3" role="status">
      <Illustration name="scroll" className="h-24 w-24 animate-float" />
      <p className="font-hand text-2xl text-brown">Turning the page…</p>
    </div>
  );
}
