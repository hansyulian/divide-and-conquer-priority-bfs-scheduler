import { useCallback } from "react";
import {
  useConfirmationModal,
  type ConfirmationModalOptions,
} from "./useConfirmationModal";
import { Highlight } from "@mantine/core";

export function useDeleteConfirmationModal() {
  const confirmationModal = useConfirmationModal();
  return useCallback(
    (value: string, options: Partial<ConfirmationModalOptions> = {}) =>
      confirmationModal({
        title: "Delete confirmation",
        children: (
          <Highlight
            highlight={value}
            children={`Are you sure want to delete ${value}?`}
          />
        ),
        ...options,
      }),
    [confirmationModal]
  );
}
