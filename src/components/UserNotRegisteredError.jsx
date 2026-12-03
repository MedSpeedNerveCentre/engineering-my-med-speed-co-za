import React from "react";

export default function UserNotRegisteredError() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-background px-6 text-center">
      <h1 className="text-xl font-semibold text-foreground">Access not available</h1>
      <p className="max-w-md text-sm text-muted-foreground">
        This account does not have access to the app yet. Ask an administrator to add you.
      </p>
    </div>
  );
}