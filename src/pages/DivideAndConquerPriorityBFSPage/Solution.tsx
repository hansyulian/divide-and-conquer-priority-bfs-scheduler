import { Button, Stack, Table, Title } from "@mantine/core";
import { useSnapshotScheduleCalculator } from "~/contexts/SnapshotScheduleCalculator";
import { useAppSelector } from "~/hooks/useAppSelector";

export function Solution() {
  const { calculateNextSolution, solution, calculatedIdealityValueIndex } =
    useSnapshotScheduleCalculator();
  const slotSnapshots = useAppSelector(
    (state) => state.scheduler.slotSnapshots
  );
  const subSlotSnapshots = useAppSelector(
    (state) => state.scheduler.subSlotSnapshots
  );
  const resourceSnapshots = useAppSelector(
    (state) => state.scheduler.resourceSnapshots
  );
  if (!solution) {
    return null;
  }
  console.log(solution);
  return (
    <Stack>
      <Title order={3}>Solution</Title>
      <Title order={6}>
        Quality: {calculatedIdealityValueIndex.toFixed(2)}%
      </Title>
      <Table>
        <Table.Thead>
          <Table.Tr>
            <Table.Td></Table.Td>
            {subSlotSnapshots.map((subSlot) => (
              <Table.Td key={subSlot.label}>{subSlot.label}</Table.Td>
            ))}
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          {slotSnapshots.map((slot, slotIndex) => (
            <Table.Tr key={slot.label}>
              <Table.Td>{slot.label}</Table.Td>
              {subSlotSnapshots.map((subSlot, subSlotIndex) => {
                const resources = solution[slotIndex][subSlotIndex].map(
                  (resourceIndex) => resourceSnapshots[resourceIndex].label
                );
                return (
                  <Table.Td key={subSlot.label}>
                    {resources.join(", ") || "-"}
                  </Table.Td>
                );
              })}
            </Table.Tr>
          ))}
        </Table.Tbody>
      </Table>
      <Button onClick={calculateNextSolution}>Next</Button>
    </Stack>
  );
}
