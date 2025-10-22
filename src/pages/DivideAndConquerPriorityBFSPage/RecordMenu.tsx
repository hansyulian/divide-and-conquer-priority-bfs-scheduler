import { Menu, Typography } from "@mantine/core";
import { IconDots, IconPencil, IconTrash } from "@tabler/icons-react";
import { useMemo } from "react";

export type RecordMenuProps = {
  onEdit: () => void;
  onDelete: () => void;
  children?: React.ReactNode;
};

export function RecordMenu(props: RecordMenuProps) {
  const { onEdit, onDelete, children } = props;

  const normalizedChildren = useMemo(() => {
    if (!children) {
      return <IconDots></IconDots>;
    }
    if (typeof children === "string") {
      return <Typography>{children}</Typography>;
    }
    return children;
  }, [children]);

  return (
    <Menu trigger="click-hover">
      <Menu.Target>{normalizedChildren}</Menu.Target>
      <Menu.Dropdown>
        <Menu.Item leftSection={<IconPencil></IconPencil>} onClick={onEdit}>
          Edit
        </Menu.Item>
        <Menu.Item
          leftSection={<IconTrash></IconTrash>}
          color="red"
          onClick={onDelete}
        >
          Delete
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
}
