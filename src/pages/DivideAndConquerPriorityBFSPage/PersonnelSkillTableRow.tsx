import { Table, Checkbox, Stack } from "@mantine/core";
import classes from "./common.module.css";
import { memo } from "react";
import { useAppSelector } from "~/hooks/useAppSelector";
import { useAppDispatch } from "~/hooks/useAppDispatch";
import { RecordMenu } from "./RecordMenu";
import { resourceActions } from "~/redux/resourceSlice";
import { useDeleteConfirmationModal } from "~/hooks/useDeleteConfirmationModal";

type PersonnelSkillTableRowProps = {
  index: number;
};

export const PersonnelSkillTableRow = memo(
  (props: PersonnelSkillTableRowProps) => {
    const { index } = props;
    const resource = useAppSelector((state) => state.resource.records[index]);
    const subSlots = useAppSelector((state) => state.subSlot.records);
    const dispatch = useAppDispatch();
    const deleteConfirmationModal = useDeleteConfirmationModal();

    const toggleResourceSubSlot = (subSlot: number) => {
      const newSubSlotIndexes = [...resource.subSlotIndexes];
      const subSlotIndex = newSubSlotIndexes.indexOf(subSlot);
      if (subSlotIndex === -1) {
        newSubSlotIndexes.push(subSlot);
      } else {
        newSubSlotIndexes.splice(subSlotIndex, 1);
      }
      dispatch(
        resourceActions.updateAt({
          index,
          value: {
            ...resource,
            subSlotIndexes: newSubSlotIndexes,
          },
        })
      );
    };

    const edit = () => {
      dispatch(resourceActions.setFormModalVisible(true));
      dispatch(resourceActions.setSelectedIndex(index));
    };

    const remove = async () => {
      if (!(await deleteConfirmationModal(resource.label))) {
        return;
      }
      dispatch(resourceActions.deleteAt(index));
    };

    return (
      <Table.Tr>
        <Table.Td className={classes.tableHeader}>
          <RecordMenu onEdit={edit} onDelete={remove}>
            {resource.label}
          </RecordMenu>
        </Table.Td>
        {subSlots.map((subSlot, index) => (
          <Table.Td key={`${resource.label}-${subSlot.label}`}>
            <Stack align="center">
              <Checkbox
                checked={resource.subSlotIndexes.includes(index)}
                onChange={() => toggleResourceSubSlot(index)}
              />
            </Stack>
          </Table.Td>
        ))}
        <Table.Td></Table.Td>
      </Table.Tr>
    );
  }
);
