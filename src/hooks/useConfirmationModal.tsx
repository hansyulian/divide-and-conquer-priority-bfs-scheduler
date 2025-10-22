import type { MantineColor } from "@mantine/core";
import { modals } from "@mantine/modals";
import { useCallback, type ReactNode } from "react";

export type ConfirmationModalOptions = {
  title: string;
  children: ReactNode;
  labels?: {
    confirm?: string;
    cancel?: string;
  };
  confirmProps?: {
    color?: MantineColor;
  };
};

export function useConfirmationModal() {
  return useCallback((options: ConfirmationModalOptions) => {
    return new Promise((resolve) => {
      modals.openConfirmModal({
        centered: true,
        ...options,
        labels: {
          confirm: "Confirm",
          cancel: "Cancel",
          ...options.labels,
        },
        onConfirm: () => {
          resolve(true);
        },
        onCancel: () => {
          resolve(false);
        },
      });
    });
  }, []);
}
