import { Table } from "@mantine/core";
import classes from "./PeopleSkillTable.module.css";
import { PeopleSkillTableRow } from "./PeopleSkillTableRow";
import { useAppSelector } from "~/hooks/useAppSelector";
import { mapLength } from "~/utils/mapLength";

export function PeopleSkillTable() {
  const subSlots = useAppSelector((state) => state.scheduler.subSlots);
  const resourceLength = useAppSelector(
    (state) => state.scheduler.resources.length
  );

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
        {mapLength(resourceLength, (index) => (
          <PeopleSkillTableRow
            key={`resource-subslot-${index}`}
            index={index}
          />
        ))}
      </Table.Tbody>
    </Table>
  );
}
