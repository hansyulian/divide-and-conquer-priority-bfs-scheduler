import { Checkbox, Stack, Table } from "@mantine/core";
import { useAppSelector } from "~/hooks/useAppSelector";
import classes from "./common.module.css";
import { useAppDispatch } from "~/hooks/useAppDispatch";
import { resourceActions } from "~/redux/resourceSlice";
import { RecordMenu } from "./RecordMenu";
import { useDeleteConfirmationModal } from "~/hooks/useDeleteConfirmationModal";

type PersonnelAvailabilityTableRowProps = {
  index: number;
};

export function PersonnelAvailabilityTableRow(
  props: PersonnelAvailabilityTableRowProps
) {
  const { index } = props;
  const resource = useAppSelector((state) => state.resource.records[index]);
  const slots = useAppSelector((state) => state.slot.records);
  const dispatch = useAppDispatch();
  const deleteConfirmationModal = useDeleteConfirmationModal();

  const toggleResourceSlot = (slot: number) => {
    const newSlotIndexes = [...resource.slotIndexes];
    const slotIndex = newSlotIndexes.indexOf(slot);
    if (slotIndex === -1) {
      newSlotIndexes.push(slot);
    } else {
      newSlotIndexes.splice(slotIndex, 1);
    }
    dispatch(
      resourceActions.updateAt({
        index,
        value: {
          ...resource,
          slotIndexes: newSlotIndexes,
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
      {slots.map((slot, index) => (
        <Table.Td key={`${resource.label}-${slot.label}`}>
          <Stack align="center">
            <Checkbox
              checked={resource.slotIndexes.includes(index)}
              onChange={() => toggleResourceSlot(index)}
            />
          </Stack>
        </Table.Td>
      ))}
      <Table.Td></Table.Td>
    </Table.Tr>
  );
}
