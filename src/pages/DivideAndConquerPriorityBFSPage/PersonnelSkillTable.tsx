import { ActionIcon, Table } from "@mantine/core";
import classes from "./common.module.css";
import { PersonnelSkillTableRow } from "./PersonnelSkillTableRow";
import { useAppSelector } from "~/hooks/useAppSelector";
import { mapLength } from "~/utils/mapLength";
import { actionIconPresets } from "~/config/constants";
import { RecordMenu } from "./RecordMenu";
import { useDeleteConfirmationModal } from "../../hooks/useDeleteConfirmationModal";

import { resourceActions } from "~/redux/resourceSlice";
import { useAppDispatch } from "~/hooks/useAppDispatch";
import { subSlotActions } from "~/redux/subSlotSlice";

export function PersonnelSkillTable() {
  const subSlots = useAppSelector((state) => state.subSlot.records);
  const resourceLength = useAppSelector(
    (state) => state.resource.records.length
  );
  const deleteConfirmationModal = useDeleteConfirmationModal();
  const dispatch = useAppDispatch();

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

  const addSubSlot = () => {
    dispatch(subSlotActions.setFormModalVisible(true));
    dispatch(subSlotActions.setSelectedIndex(null));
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
          {subSlots.map((subSlot, index) => (
            <Table.Td
              key={subSlot.label}
              className={classes.tableHeader}
              width={150}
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
        {mapLength(resourceLength, (index) => (
          <PersonnelSkillTableRow
            key={`resource-subslot-${index}`}
            index={index}
          />
        ))}
        <Table.Tr>
          <Table.Td ta="center">
            <ActionIcon {...actionIconPresets.add} onClick={addResource} />
          </Table.Td>
          <Table.Td colSpan={subSlots.length}></Table.Td>
          <Table.Td></Table.Td>
        </Table.Tr>
      </Table.Tbody>
    </Table>
  );
}
