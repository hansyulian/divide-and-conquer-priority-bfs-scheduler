import { Table } from "@mantine/core";
import classes from "./PeopleSkillTable.module.css";
import { useAppSelector } from "~/hooks/useAppSelector";
import { mapLength } from "~/utils/mapLength";
import { WeeklyRequirementTableRow } from "./WeeklyRequirementTableRow";

export function WeeklyRequirementTable() {
  const subSlots = useAppSelector((state) => state.scheduler.subSlots);
  const slotLengthb = useAppSelector((state) => state.scheduler.slots.length);

  return (
    <Table>
      <Table.Thead>
        <Table.Tr>
          <Table.Td></Table.Td>
          {subSlots.map((subSlot) => (
            <Table.Td key={subSlot.label} className={classes.tableHeader}>
              {subSlot.label}
            </Table.Td>
          ))}
        </Table.Tr>
      </Table.Thead>
      <Table.Tbody>
        {mapLength(slotLengthb, (index) => (
          <WeeklyRequirementTableRow
            key={`slots-subslot-${index}`}
            index={index}
          />
        ))}
      </Table.Tbody>
    </Table>
  );
}
