import { Button, Group, Modal, Stack, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { useEffect, useState } from "react";
import { buttonPresets } from "~/config/constants";
import { useAppDispatch } from "~/hooks/useAppDispatch";
import { useAppSelector } from "~/hooks/useAppSelector";
import { resourceActions } from "~/redux/resourceSlice";
import { slotActions } from "~/redux/slotSlice";
import { mapLength } from "~/utils/mapLength";

export function SlotFormModal() {
  const selectedIndex = useAppSelector((state) => state.slot.selectedIndex);
  const formVisible = useAppSelector((state) => state.slot.isFormModalVisible);
  const records = useAppSelector((state) => state.slot.records);
  const subSlotLength = useAppSelector((state) => state.subSlot.records.length);
  const resources = useAppSelector((state) => state.resource.records);
  const dispatch = useAppDispatch();
  const [value, setValue] = useState("");
  const isEditMode = !!selectedIndex;

  const close = () => {
    dispatch(slotActions.setSelectedIndex(null));
    dispatch(slotActions.setFormModalVisible(false));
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
        slotActions.updateAt({ index: selectedIndex, value: form.values })
      );
    } else {
      dispatch(
        slotActions.add({
          ...form.values,
          subSlotsRequirements: mapLength(subSlotLength, () => 1),
        })
      );
      const newSlotIndex = records.length;
      for (const resource of resources) {
        dispatch(
          resourceActions.updateAt({
            index: resources.indexOf(resource),
            value: {
              ...resource,
              slotIndexes: [...resource.slotIndexes, newSlotIndex],
            },
          })
        );
      }
    }
    setValue("");
    close();
  };

  return (
    <Modal opened={formVisible} onClose={close} title="Session">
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
