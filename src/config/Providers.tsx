import { createTheme, MantineProvider } from "@mantine/core";
import type { PropsWithChildren } from "react";
import { Provider } from "react-redux";
import { store } from "~/redux/store";

const theme = createTheme({});

export function Providers(props: PropsWithChildren) {
  return (
    <MantineProvider theme={theme}>
      <Provider store={store}>{props.children}</Provider>
    </MantineProvider>
  );
}
