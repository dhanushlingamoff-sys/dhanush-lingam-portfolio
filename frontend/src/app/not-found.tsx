import { PillButton } from "@/components/ui/Buttons";

export default function NotFound() {
  return (
    <div className="container-site flex min-h-[80svh] flex-col justify-center pb-24 pt-44">
      <p className="font-mono text-sm text-muted">GET {"<this page>"} → 404 Not Found</p>
      <h1 className="text-display mt-6">This route doesn&apos;t exist.</h1>
      <div className="mt-14">
        <PillButton href="/">Back to home</PillButton>
      </div>
    </div>
  );
}
