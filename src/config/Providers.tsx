import { createTheme, MantineProvider, Table } from "@mantine/core";
import { ModalsProvider } from "@mantine/modals";
import type { PropsWithChildren } from "react";
import { Provider } from "react-redux";
import { SnapshotScheduleCalculatorProvider } from "~/contexts/SnapshotScheduleCalculator";
import { store } from "~/redux/store";

const theme = createTheme({
  components: {
    Table: Table.extend({
      defaultProps: {
        striped: true,
        highlightOnHover: true,
        withTableBorder: true,
        withColumnBorders: true,
      },
    }),
  },
});

export function Providers(props: PropsWithChildren) {
  return (
    <MantineProvider theme={theme}>
      <Provider store={store}>
        <ModalsProvider>
          <SnapshotScheduleCalculatorProvider>
            {props.children}
          </SnapshotScheduleCalculatorProvider>
        </ModalsProvider>
      </Provider>
    </MantineProvider>
  );
}
