import { Button, Group, Modal, Stack, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { useEffect, useState } from "react";
import { buttonPresets } from "~/config/constants";
import { useAppDispatch } from "~/hooks/useAppDispatch";
import { useAppSelector } from "~/hooks/useAppSelector";
import { slotActions } from "~/redux/slotSlice";
import { subSlotActions } from "~/redux/subSlotSlice";

export function SubSlotFormModal() {
  const selectedIndex = useAppSelector((state) => state.subSlot.selectedIndex);
  const formVisible = useAppSelector(
    (state) => state.subSlot.isFormModalVisible
  );
  const records = useAppSelector((state) => state.subSlot.records);
  const slots = useAppSelector((state) => state.slot.records);
  const dispatch = useAppDispatch();
  const [value, setValue] = useState("");
  const isEditMode = !!selectedIndex;

  const close = () => {
    dispatch(subSlotActions.setSelectedIndex(null));
    dispatch(subSlotActions.setFormModalVisible(false));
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
        subSlotActions.updateAt({ index: selectedIndex, value: form.values })
      );
    } else {
      dispatch(
        subSlotActions.add({
          ...form.values,
        })
      );
      for (let i = 0; i < slots.length; i++) {
        dispatch(
          slotActions.updateAt({
            index: i,
            value: {
              subSlotsRequirements: [...slots[i].subSlotsRequirements, 1],
            },
          })
        );
      }
    }
    setValue("");
    close();
  };

  return (
    <Modal opened={formVisible} onClose={close} title="Skill">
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
