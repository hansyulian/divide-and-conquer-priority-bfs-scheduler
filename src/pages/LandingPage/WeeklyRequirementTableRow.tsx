import { Table, NumberInput } from "@mantine/core";
import classes from "./PeopleSkillTable.module.css";
import { memo } from "react";
import { useAppSelector } from "~/hooks/useAppSelector";
import { useAppDispatch } from "~/hooks/useAppDispatch";
import { updateSlotAt } from "~/redux/schedulerSlice";

type WeeklyRequirementTableRowProps = {
  index: number;
};

export const WeeklyRequirementTableRow = memo(
  (props: WeeklyRequirementTableRowProps) => {
    const { index } = props;
    const slot = useAppSelector((state) => state.scheduler.slots[index]);
    const subSlots = useAppSelector((state) => state.scheduler.subSlots);
    const dispatch = useAppDispatch();

    const changeResourceRequirement = (
      subSlot: number,
      value: string | number
    ) => {
      const numberValue =
        typeof value === "string" ? parseInt(value) || 0 : value;
      const newSubSlotRequirements = [...slot.subSlotsRequirements];
      newSubSlotRequirements[subSlot] = numberValue;
      dispatch(
        updateSlotAt({
          index,
          value: {
            ...slot,
            subSlotsRequirements: newSubSlotRequirements,
          },
        })
      );
    };

    return (
      <Table.Tr>
        <Table.Td className={classes.tableHeader}>{slot.label}</Table.Td>
        {subSlots.map((subSlot, index) => (
          <Table.Td key={`${slot.label}-${subSlot.label}`}>
            <NumberInput
              value={slot.subSlotsRequirements[index]}
              min={0}
              onChange={(value) => changeResourceRequirement(index, value)}
            />
          </Table.Td>
        ))}
      </Table.Tr>
    );
  }
);
