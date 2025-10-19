import { Checkbox, Table } from "@mantine/core";
import { useAppSelector } from "~/hooks/useAppSelector";
import classes from "./PeopleSkillTable.module.css";
import { useAppDispatch } from "~/hooks/useAppDispatch";
import { updateResourceAt } from "~/redux/schedulerSlice";

type PeopleAvailabilityTableRowProps = {
  index: number;
};

export function PeopleAvailabilityTableRow(
  props: PeopleAvailabilityTableRowProps
) {
  const { index } = props;
  const resource = useAppSelector((state) => state.scheduler.resources[index]);
  const slots = useAppSelector((state) => state.scheduler.slots);
  const dispatch = useAppDispatch();

  const toggleResourceSlot = (slot: number) => {
    const newSlotIndexes = [...resource.slotIndexes];
    const slotIndex = newSlotIndexes.indexOf(slot);
    if (slotIndex === -1) {
      newSlotIndexes.push(slot);
    } else {
      newSlotIndexes.splice(slotIndex, 1);
    }
    dispatch(
      updateResourceAt({
        index,
        value: {
          ...resource,
          slotIndexes: newSlotIndexes,
        },
      })
    );
  };

  return (
    <Table.Tr>
      <Table.Td className={classes.tableHeader}>{resource.label}</Table.Td>
      {slots.map((slot, index) => (
        <Table.Td key={`${resource.label}-${slot.label}`}>
          <Checkbox
            checked={resource.slotIndexes.includes(index)}
            onChange={() => toggleResourceSlot(index)}
          />
        </Table.Td>
      ))}
    </Table.Tr>
  );
}
