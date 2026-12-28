"use client";

import * as React from "react";
import { Input } from "@/registry/werkui/input";
import { Modal } from "@/registry/werkui/modal";

const button =
  "h-10 cursor-pointer rounded-lg px-4 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none";

export default function ModalDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={`${button} bg-primary text-primary-foreground hover:bg-primary/90`}>
        Invite a teammate
      </button>
      <Modal
        open={open}
        onOpenChange={setOpen}
        title="Invite a teammate"
        description="They get an email with a link to your workspace."
        footer={
          <>
            <button type="button" onClick={() => setOpen(false)} className={`${button} border bg-card hover:bg-accent hover:text-accent-foreground`}>
              Cancel
            </button>
            <button type="button" onClick={() => setOpen(false)} className={`${button} bg-primary text-primary-foreground hover:bg-primary/90`}>
              Send invite
            </button>
          </>
        }
      >
        <Input label="Work email" type="email" placeholder="jane@company.com" />
      </Modal>
    </>
  );
}
