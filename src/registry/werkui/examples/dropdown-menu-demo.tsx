import { Copy, Ellipsis, ExternalLink, Pencil, Trash2 } from "lucide-react";
import { Button, IconButton } from "@/registry/werkui/button";
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuGroup, DropdownMenuItem, DropdownMenuSeparator } from "@/registry/werkui/dropdown-menu";

export default function DropdownMenuDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <DropdownMenu
        trigger={
          <IconButton label="Project actions">
            <Ellipsis />
          </IconButton>
        }
      >
        <DropdownMenuItem icon={<Pencil />} shortcut="⌘E">Edit</DropdownMenuItem>
        <DropdownMenuItem icon={<Copy />} shortcut="⌘D">Duplicate</DropdownMenuItem>
        <DropdownMenuItem icon={<ExternalLink />} href="#open">Open</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem icon={<Trash2 />} destructive>Delete</DropdownMenuItem>
      </DropdownMenu>
      <DropdownMenu trigger={<Button variant="outline">Columns</Button>} align="start">
        <DropdownMenuGroup label="Show in the table">
          <DropdownMenuCheckboxItem defaultChecked>Status</DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem defaultChecked>Customer</DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem>Country</DropdownMenuCheckboxItem>
        </DropdownMenuGroup>
      </DropdownMenu>
    </div>
  );
}
