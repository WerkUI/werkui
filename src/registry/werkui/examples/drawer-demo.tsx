"use client";

import * as React from "react";
import { Button } from "@/registry/werkui/button";
import { Drawer } from "@/registry/werkui/drawer";
import { Input } from "@/registry/werkui/input";
import { Textarea } from "@/registry/werkui/textarea";

export default function DrawerDemo() {
  const [side, setSide] = React.useState<"right" | "left" | "bottom">("right");
  const [open, setOpen] = React.useState(false);
  const show = (next: typeof side) => {
    setSide(next);
    setOpen(true);
  };
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <Button onClick={() => show("right")}>Edit customer</Button>
      <Button variant="outline" onClick={() => show("left")}>From the left</Button>
      <Button variant="outline" onClick={() => show("bottom")}>From the bottom</Button>
      <Drawer
        open={open}
        onOpenChange={setOpen}
        side={side}
        title="Edit customer"
        description="Changes are visible to your whole team."
        footer={
          <>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={() => setOpen(false)}>Save changes</Button>
          </>
        }
      >
        <div className="flex flex-col gap-5">
          <Input label="Name" defaultValue="Ava Chen" autoComplete="off" />
          <Input label="Email" type="email" defaultValue="ava@northwind.com" autoComplete="off" />
          <Textarea label="Notes" placeholder="Anything the team should know" />
        </div>
      </Drawer>
    </div>
  );
}
