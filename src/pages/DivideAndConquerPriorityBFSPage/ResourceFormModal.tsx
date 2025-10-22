import { Button, Group, Modal, Stack, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { useEffect, useState } from "react";
import { buttonPresets } from "~/config/constants";
import { useAppDispatch } from "~/hooks/useAppDispatch";
import { useAppSelector } from "~/hooks/useAppSelector";
import { resourceActions } from "~/redux/resourceSlice";
import { mapLength } from "~/utils/mapLength";

export function ResourceFormModal() {
  const selectedIndex = useAppSelector((state) => state.resource.selectedIndex);
  const formVisible = useAppSelector(
    (state) => state.resource.isFormModalVisible
  );
  const records = useAppSelector((state) => state.resource.records);
  const subSlotLength = useAppSelector((state) => state.subSlot.records.length);
  const slotLength = useAppSelector((state) => state.slot.records.length);
  const dispatch = useAppDispatch();
  const [value, setValue] = useState("");
  const isEditMode = !!selectedIndex;

  const close = () => {
    dispatch(resourceActions.setSelectedIndex(null));
    dispatch(resourceActions.setFormModalVisible(false));
  };

  useEffect(() => {
    const selectedRecord =
      selectedIndex !== null ? records[selectedIndex] : null;
    setValue(selectedRecord?.label || "");
  }, [records, selectedIndex]);

  const form = useForm({
    initialValues: {
      label: value,
    },
    validate: {
      label: (value) => (value ? null : "Required"),
    },
  });

  const save = () => {
    if (form.validate().hasErrors) {
      return;
    }
    if (isEditMode) {
      dispatch(
        resourceActions.updateAt({ index: selectedIndex, value: form.values })
      );
    } else {
      dispatch(
        resourceActions.add({
          ...form.values,
          slotIndexes: mapLength(slotLength, (index) => index),
          subSlotIndexes: mapLength(subSlotLength, (index) => index),
        })
      );
    }
    setValue("");
    close();
  };

  return (
    <Modal opened={formVisible} onClose={close} title="Personnel">
      <Stack>
        <TextInput label="Label" {...form.getInputProps("label")} />
        <Group justify="flex-end">
          <Button {...buttonPresets.cancel} onClick={close}>
            Cancel
          </Button>
          <Button {...buttonPresets.save} onClick={save}>
            Save
          </Button>
        </Group>
      </Stack>
    </Modal>
  );
}
