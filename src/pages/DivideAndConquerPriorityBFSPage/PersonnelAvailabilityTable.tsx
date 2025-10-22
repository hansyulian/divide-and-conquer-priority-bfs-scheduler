import { ActionIcon, Table } from "@mantine/core";
import { useAppSelector } from "~/hooks/useAppSelector";
import { mapLength } from "~/utils/mapLength";
import classes from "./common.module.css";
import { PersonnelAvailabilityTableRow } from "./PersonnelAvailabilityTableRow";
import { actionIconPresets } from "~/config/constants";
import { useAppDispatch } from "~/hooks/useAppDispatch";
import { slotActions } from "~/redux/slotSlice";
import { resourceActions } from "~/redux/resourceSlice";
import { useDeleteConfirmationModal } from "~/hooks/useDeleteConfirmationModal";
import { RecordMenu } from "./RecordMenu";

export function PersonnelAvailabilityTable() {
  const dispatch = useAppDispatch();
  const resourceLength = useAppSelector(
    (state) => state.resource.records.length
  );
  const slots = useAppSelector((state) => state.slot.records);
  const deleteConfirmationModal = useDeleteConfirmationModal();

  const onEdit = (subSlotIndex: number) => {
    dispatch(slotActions.setFormModalVisible(true));
    dispatch(slotActions.setSelectedIndex(subSlotIndex));
  };

  const onDelete = async (index: number) => {
    const record = slots[index];
    if (!(await deleteConfirmationModal(record.label))) {
      return;
    }
    dispatch(slotActions.deleteAt(index));
  };

  const addSlot = () => {
    dispatch(slotActions.setFormModalVisible(true));
    dispatch(slotActions.setSelectedIndex(null));
  };
  const addResource = () => {
    dispatch(resourceActions.setFormModalVisible(true));
    dispatch(resourceActions.setSelectedIndex(null));
  };

  return (
    <Table>
      <Table.Thead>
        <Table.Tr>
          <Table.Td></Table.Td>
          {slots.map((slot, index) => (
            <Table.Td
              width={100}
              className={classes.tableHeader}
              key={slot.label}
            >
              <RecordMenu
                onEdit={() => {
                  onEdit(index);
                }}
                onDelete={() => {
                  onDelete(index);
                }}
              >
                {slot.label}
              </RecordMenu>
            </Table.Td>
          ))}
          <Table.Td width={1}>
            <ActionIcon {...actionIconPresets.add} onClick={addSlot} />
          </Table.Td>
        </Table.Tr>
      </Table.Thead>
      <Table.Tbody>
        {mapLength(resourceLength, (index) => (
          <PersonnelAvailabilityTableRow
            key={`resource-slot-${index}`}
            index={index}
          />
        ))}
        <Table.Tr>
          <Table.Td ta="center">
            <ActionIcon {...actionIconPresets.add} onClick={addResource} />
          </Table.Td>
          <Table.Td colSpan={slots.length}></Table.Td>
          <Table.Td></Table.Td>
        </Table.Tr>
      </Table.Tbody>
    </Table>
  );
}
