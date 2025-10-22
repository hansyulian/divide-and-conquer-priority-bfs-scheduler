import type { ActionIconProps, ButtonProps } from "@mantine/core";
import {
  IconDeviceFloppy,
  IconPencil,
  IconPlus,
  IconTrash,
  IconX,
} from "@tabler/icons-react";
import { typeLocker } from "~/utils/typeLocker";

export const buttonPresets = typeLocker<Partial<ButtonProps>>()({
  add: {
    rightSection: <IconPlus />,
    color: "green",
  },
  edit: {
    rightSection: <IconPencil />,
    color: "blue",
  },
  delete: {
    rightSection: <IconTrash />,
    color: "red",
  },
  cancel: {
    rightSection: <IconX />,
    color: "red",
    variant: "outline",
  },
  save: {
    rightSection: <IconDeviceFloppy />,
    color: "green",
  },
});

export const actionIconPresets = typeLocker<Partial<ActionIconProps>>()({
  add: {
    children: <IconPlus />,
    color: "green",
  },
  edit: {
    children: <IconPencil />,
    color: "blue",
  },
  delete: {
    children: <IconTrash />,
    color: "red",
  },
});
