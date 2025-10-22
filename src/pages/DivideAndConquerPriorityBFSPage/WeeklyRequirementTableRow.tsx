import { NumberInput, Table } from "@mantine/core";
import { memo } from "react";
import { useAppDispatch } from "~/hooks/useAppDispatch";
import { useAppSelector } from "~/hooks/useAppSelector";
import { useDeleteConfirmationModal } from "~/hooks/useDeleteConfirmationModal";
import classes from "./common.module.css";
import { RecordMenu } from "./RecordMenu";
import { slotActions } from "~/redux/slotSlice";

type WeeklyRequirementTableRowProps = {
  index: number;
};

export const WeeklyRequirementTableRow = memo(
  (props: WeeklyRequirementTableRowProps) => {
    const { index } = props;
    const slot = useAppSelector((state) => state.slot.records[index]);
    const subSlots = useAppSelector((state) => state.subSlot.records);
    const dispatch = useAppDispatch();
    const deleteConfirmationModal = useDeleteConfirmationModal();

    const changeResourceRequirement = (
      subSlot: number,
      value: string | number
    ) => {
      const numberValue =
        typeof value === "string" ? parseInt(value) || 0 : value;
      const newSubSlotRequirements = [...slot.subSlotsRequirements];
      newSubSlotRequirements[subSlot] = numberValue;
      dispatch(
        slotActions.updateAt({
          index,
          value: {
            ...slot,
            subSlotsRequirements: newSubSlotRequirements,
          },
        })
      );
    };

    const edit = () => {
      dispatch(slotActions.setFormModalVisible(true));
      dispatch(slotActions.setSelectedIndex(index));
    };

    const remove = async () => {
      if (!(await deleteConfirmationModal(slot.label))) {
        return;
      }
      dispatch(slotActions.deleteAt(index));
    };

    return (
      <Table.Tr>
        <Table.Td className={classes.tableHeader}>
          <RecordMenu onEdit={edit} onDelete={remove}>
            {slot.label}
          </RecordMenu>
        </Table.Td>
        {subSlots.map((subSlot, index) => (
          <Table.Td key={`${slot.label}-${subSlot.label}`}>
            <NumberInput
              value={slot.subSlotsRequirements[index]}
              min={0}
              onChange={(value) => changeResourceRequirement(index, value)}
            />
          </Table.Td>
        ))}
        <Table.Td />
      </Table.Tr>
    );
  }
);
