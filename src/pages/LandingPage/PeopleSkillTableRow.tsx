import { Table, Checkbox } from "@mantine/core";
import classes from "./PeopleSkillTable.module.css";
import { memo } from "react";
import { useAppSelector } from "~/hooks/useAppSelector";
import { useAppDispatch } from "~/hooks/useAppDispatch";
import { updateResourceAt } from "~/redux/schedulerSlice";

type PeopleSkillTableRowProps = {
  index: number;
};

export const PeopleSkillTableRow = memo((props: PeopleSkillTableRowProps) => {
  const { index } = props;
  const resource = useAppSelector((state) => state.scheduler.resources[index]);
  const subSlots = useAppSelector((state) => state.scheduler.subSlots);
  const dispatch = useAppDispatch();

  const toggleResourceSubSlot = (subSlot: number) => {
    const newSubSlotIndexes = [...resource.subSlotIndexes];
    const subSlotIndex = newSubSlotIndexes.indexOf(subSlot);
    if (subSlotIndex === -1) {
      newSubSlotIndexes.push(subSlot);
    } else {
      newSubSlotIndexes.splice(subSlotIndex, 1);
    }
    dispatch(
      updateResourceAt({
        index,
        value: {
          ...resource,
          subSlotIndexes: newSubSlotIndexes,
        },
      })
    );
  };

  return (
    <Table.Tr>
      <Table.Td className={classes.tableHeader}>{resource.label}</Table.Td>
      {subSlots.map((subSlot, index) => (
        <Table.Td key={`${resource.label}-${subSlot.label}`}>
          <Checkbox
            checked={resource.subSlotIndexes.includes(index)}
            onChange={() => toggleResourceSubSlot(index)}
          />
        </Table.Td>
      ))}
    </Table.Tr>
  );
});
