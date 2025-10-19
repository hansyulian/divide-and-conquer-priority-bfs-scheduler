import { Table } from "@mantine/core";
import { useAppSelector } from "~/hooks/useAppSelector";
import { mapLength } from "~/utils/mapLength";
import classes from "./PeopleSkillTable.module.css";
import { PeopleAvailabilityTableRow } from "./PeopleAvailabilityTableRow";

export function PeopleAvailabilityTable() {
  const resourceLength = useAppSelector(
    (state) => state.scheduler.resources.length
  );
  const slots = useAppSelector((state) => state.scheduler.slots);

  return (
    <Table>
      <Table.Thead>
        <Table.Tr>
          <Table.Td></Table.Td>
          {slots.map((slot) => (
            <Table.Td className={classes.tableHeader} key={slot.label}>
              {slot.label}
            </Table.Td>
          ))}
          <Table.Td></Table.Td>
        </Table.Tr>
      </Table.Thead>
      <Table.Tbody>
        {mapLength(resourceLength, (index) => (
          <PeopleAvailabilityTableRow
            key={`resource-slot-${index}`}
            index={index}
          />
        ))}
      </Table.Tbody>
    </Table>
  );
}
