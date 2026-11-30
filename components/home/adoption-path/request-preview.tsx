import { Field } from "./field";
import { Pointer } from "./pointer";
import { Window } from "./window";

export function RequestPreview() {
  return (
    <Window page="Pet details · Adoption request" className="grid gap-2">
      <div className="grid grid-cols-2 gap-2">
        <Field label="Phone number" value="Enter your phone number" />
        <Field label="Address" value="Enter your address" />
      </div>
      <span className="relative mt-1 justify-self-end rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground">
        Send request
        <Pointer />
      </span>
    </Window>
  );
}
