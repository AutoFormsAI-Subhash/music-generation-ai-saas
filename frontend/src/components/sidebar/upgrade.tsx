"use client";

import { authClient } from "~/lib/auth-client";
import { Button } from "../ui/button";

export default function Upgrade() {
  const upgrade = async () => {
    await authClient.checkout({
      products: [
        "aae543a5-6b62-4f52-aeaf-8e38995ddfcb",
        "564228d6-b594-41d8-8eb8-2fcb7a9b9f36",
        "71f44e76-cf8c-4b54-b06b-5fb4d6bfc615",
      ],
    });
  };
  return (
    <Button
      variant="outline"
      size="sm"
      className="ml-2 cursor-pointer text-orange-400"
      onClick={upgrade}
    >
      Upgrade
    </Button>
  );
}
