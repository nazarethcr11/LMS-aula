import { Suspense } from "react";
import { CompleteProfileForm } from "./_components/CompleteProfileForm";

export default function CompleteProfilePage() {
  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <Suspense>
        <CompleteProfileForm />
      </Suspense>
    </div>
  );
}