"use client";

import { useWindoEvent } from "@/lib/hooks/useWindowEvent";
import { getUniqueId } from "@/lib/utils/crypto";
import { useClientActions } from "@/stores/useClientStore";
import { useToastActions } from "@/stores/useToastStore";

const NetworkManager = () => {
  const { updateStore: updateWindowStore } = useClientActions();
  const toastActions = useToastActions();

  useWindoEvent("online", (e) => {
    updateWindowStore("isOnline", true);
    toastActions.addToast({
      id: getUniqueId(4), message: "You are back online!", type: "success", channel: "network",
    });
  });

  useWindoEvent("offline", () => {
    updateWindowStore("isOnline", false);
    toastActions.addToast({
      id: getUniqueId(4), message: "You are offline!", type: "warn", channel: "network",
    });
  });

  return null;
};

export default NetworkManager;
