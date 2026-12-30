import { Button } from "@/registry/werkui/button";
import { Input } from "@/registry/werkui/input";
import { Popover, PopoverClose } from "@/registry/werkui/popover";

export default function PopoverDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Popover
        trigger={<Button variant="outline">Rename</Button>}
        title="Rename project"
        footer={
          <>
            <PopoverClose>
              <Button size="sm" variant="outline">Cancel</Button>
            </PopoverClose>
            <PopoverClose>
              <Button size="sm">Save</Button>
            </PopoverClose>
          </>
        }
      >
        <Input label="Name" defaultValue="Website relaunch" autoComplete="off" />
      </Popover>
      <Popover
        trigger={<Button variant="destructive">Remove member</Button>}
        title="Remove this member?"
        description="They lose access to all projects right away."
        footer={
          <>
            <PopoverClose>
              <Button size="sm" variant="outline">Cancel</Button>
            </PopoverClose>
            <PopoverClose>
              <Button size="sm" variant="destructive">Remove</Button>
            </PopoverClose>
          </>
        }
      />
    </div>
  );
}
