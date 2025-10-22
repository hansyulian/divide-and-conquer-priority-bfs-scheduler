import { ActionIcon, Table } from "@mantine/core";
import classes from "./common.module.css";
import { useAppSelector } from "~/hooks/useAppSelector";
import { mapLength } from "~/utils/mapLength";
import { WeeklyRequirementTableRow } from "./WeeklyRequirementTableRow";
import { actionIconPresets } from "~/config/constants";
import { useAppDispatch } from "~/hooks/useAppDispatch";
import { slotActions } from "~/redux/slotSlice";
import { subSlotActions } from "~/redux/subSlotSlice";
import { useDeleteConfirmationModal } from "~/hooks/useDeleteConfirmationModal";
import { RecordMenu } from "./RecordMenu";

export function WeeklyRequirementTable() {
  const subSlots = useAppSelector((state) => state.subSlot.records);
  const slotLength = useAppSelector((state) => state.slot.records.length);
  const dispatch = useAppDispatch();
  const deleteConfirmationModal = useDeleteConfirmationModal();

  const onEdit = (subSlotIndex: number) => {
    dispatch(subSlotActions.setFormModalVisible(true));
    dispatch(subSlotActions.setSelectedIndex(subSlotIndex));
  };

  const onDelete = async (index: number) => {
    const record = subSlots[index];
    if (!(await deleteConfirmationModal(record.label))) {
      return;
    }
    dispatch(subSlotActions.deleteAt(index));
  };

  const addSlot = () => {
    dispatch(slotActions.setFormModalVisible(true));
    dispatch(slotActions.setSelectedIndex(null));
  };
  const addSubSlot = () => {
    dispatch(subSlotActions.setFormModalVisible(true));
    dispatch(subSlotActions.setSelectedIndex(null));
  };
  return (
    <Table>
      <Table.Thead>
        <Table.Tr>
          <Table.Td></Table.Td>
          {subSlots.map((subSlot, index) => (
            <Table.Td
              key={subSlot.label}
              className={classes.tableHeader}
              width={100}
              ta="center"
            >
              <RecordMenu
                onEdit={() => {
                  onEdit(index);
                }}
                onDelete={() => {
                  onDelete(index);
                }}
              >
                {subSlot.label}
              </RecordMenu>
            </Table.Td>
          ))}
          <Table.Td width={1}>
            <ActionIcon {...actionIconPresets.add} onClick={addSubSlot} />
          </Table.Td>
        </Table.Tr>
      </Table.Thead>
      <Table.Tbody>
        {mapLength(slotLength, (index) => (
          <WeeklyRequirementTableRow
            key={`slots-subslot-${index}`}
            index={index}
          />
        ))}
        <Table.Tr>
          <Table.Td ta="center">
            <ActionIcon {...actionIconPresets.add} onClick={addSlot} />
          </Table.Td>
          <Table.Td colSpan={subSlots.length}></Table.Td>
          <Table.Td></Table.Td>
        </Table.Tr>
      </Table.Tbody>
    </Table>
  );
}
