import { Container, Paper, Stack, Tabs, Title } from "@mantine/core";
import { useEffect } from "react";
import { PeopleSkillTable } from "./PeopleSkillTable";
import { useAppDispatch } from "~/hooks/useAppDispatch";
import { fillSample } from "~/redux/schedulerSlice";
import { PeopleAvailabilityTable } from "./PeopleAvailabilityTable";
import { WeeklyRequirementTable } from "./WeeklyRequirementTable";
import { ValueControls } from "./ValueControls";

export function LandingPage() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fillSample());
  }, [dispatch]);

  return (
    <Container>
      <Paper shadow="md" p="md" mt="xl">
        <Stack>
          <Title order={2}>Divide And Conquer Priority BFS Scheduler</Title>
          <Title order={4}>Setup</Title>
          <ValueControls />
          <Tabs>
            <Tabs.List defaultValue="skills">
              <Tabs.Tab value="skills">People-Skill</Tabs.Tab>
              <Tabs.Tab value="availability">People-Availability</Tabs.Tab>
              <Tabs.Tab value="requirement">Weekly-Requirement</Tabs.Tab>
            </Tabs.List>
            <Tabs.Panel value="skills">
              <PeopleSkillTable />
            </Tabs.Panel>
            <Tabs.Panel value="availability">
              <PeopleAvailabilityTable />
            </Tabs.Panel>
            <Tabs.Panel value="requirement">
              <WeeklyRequirementTable />
            </Tabs.Panel>
          </Tabs>
        </Stack>
      </Paper>
    </Container>
  );
}
