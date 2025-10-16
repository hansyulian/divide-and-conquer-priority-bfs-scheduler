import type { Resource } from "~/models/Resource";
import type { Slot } from "~/models/Slot";
import type { SubSlot } from "~/models/SubSlot";

export class DivideAndConquerPriorityBFS {
  private resources: Resource[];
  private slots: Slot[];
  private subSlots: SubSlot[];

  constructor(resources: Resource[], slots: Slot[], subSlots: SubSlot[]) {
    this.resources = resources;
    this.slots = slots;
    this.subSlots = subSlots;
  }




}