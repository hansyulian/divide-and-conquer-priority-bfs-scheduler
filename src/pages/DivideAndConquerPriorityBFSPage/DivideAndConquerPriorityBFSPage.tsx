import { Button, Container, Paper, Stack, Tabs, Title } from "@mantine/core";
import { useEffect } from "react";
import { PersonnelSkillTable } from "./PersonnelSkillTable";
import { PersonnelAvailabilityTable } from "./PersonnelAvailabilityTable";
import { WeeklyRequirementTable } from "./WeeklyRequirementTable";
import { useSetSampleData } from "~/hooks/useSetSampleData";
import { ResourceFormModal } from "./ResourceFormModal";
import { SlotFormModal } from "./SlotFormModal";
import { SubSlotFormModal } from "./SubSlotFormModal";
import { useSnapshotScheduleDetails } from "~/hooks/useSnapshotScheduleDetails";
import { Solution } from "./Solution";

export function DivideAndConquerPriorityBFSPage() {
  const setSampleData = useSetSampleData();
  const calculateSchedule = useSnapshotScheduleDetails();

  useEffect(() => {
    setSampleData();
  }, [setSampleData]);

  const calculate = () => {
    calculateSchedule();
  };

  return (
    <Container>
      <Paper shadow="md" p="md" mt="xl">
        <Stack>
          <Title order={2}>Divide And Conquer Priority BFS Scheduler</Title>
          <Title order={4}>Setup</Title>
          <Tabs variant="outline" defaultValue="skills">
            <Tabs.List>
              <Tabs.Tab value="skills">Personnel - Skill</Tabs.Tab>
              <Tabs.Tab value="availability">Personnel - Availability</Tabs.Tab>
              <Tabs.Tab value="requirement">Weekly - Requirement</Tabs.Tab>
            </Tabs.List>
            <Tabs.Panel value="skills">
              <PersonnelSkillTable />
            </Tabs.Panel>
            <Tabs.Panel value="availability">
              <PersonnelAvailabilityTable />
            </Tabs.Panel>
            <Tabs.Panel value="requirement">
              <WeeklyRequirementTable />
            </Tabs.Panel>
          </Tabs>
          <Button onClick={calculate}>Calculate!</Button>
          <Solution />
        </Stack>
      </Paper>
      <ResourceFormModal />
      <SlotFormModal />
      <SubSlotFormModal />
    </Container>
  );
}
