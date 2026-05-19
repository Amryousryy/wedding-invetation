"use client";

import { useEffect, useRef } from "react";

interface ViewCounterProps {
  invitationId: string;
}

export function ViewCounter({ invitationId }: ViewCounterProps) {
  const counted = useRef(false);

  useEffect(() => {
    if (counted.current) return;
    counted.current = true;

    fetch(`/api/invitations/${invitationId}/views`, {
      method: "PATCH",
    }).catch(() => {
      // silently ignore
    });
  }, [invitationId]);

  return null;
}
