import { Lamp, ShoppingBag, Shirt, Watch } from "lucide-react";
import { Avatar } from "@/registry/werkui/avatar";
import { ListCard, ListItem, ListItemMedia } from "@/registry/werkui/list-card";

export default function ListCardDemo() {
  return (
    <div className="grid w-full max-w-3xl grid-cols-[repeat(auto-fit,minmax(min(18rem,100%),1fr))] gap-4">
      <ListCard title="Latest customers" action={<a href="#">See all</a>}>
        <ListItem media={<Avatar name="Harry Joe" />} title="Harry Joe" subtitle="20 purchases" value="$1,240" />
        <ListItem media={<Avatar name="Martha June" />} title="Martha June" subtitle="10 purchases" value="$860" />
        <ListItem media={<Avatar name="Michal Clerk" />} title="Michal Clerk" subtitle="30 purchases" value="$2,310" />
        <ListItem media={<Avatar name="Sara Lin" />} title="Sara Lin" subtitle="8 purchases" value="$420" />
      </ListCard>
      <ListCard highlight title="Best sellers" action={<a href="#">See all</a>}>
        <ListItem media={<ListItemMedia><Shirt /></ListItemMedia>} title="Diamond T-shirt" subtitle="120 sales" value="$25.00" />
        <ListItem media={<ListItemMedia><ShoppingBag /></ListItemMedia>} title="Canvas bag" subtitle="96 sales" value="$18.00" />
        <ListItem media={<ListItemMedia><Watch /></ListItemMedia>} title="Smart watch" subtitle="84 sales" value="$50.00" />
        <ListItem media={<ListItemMedia><Lamp /></ListItemMedia>} title="Desk lamp" subtitle="62 sales" value="$45.00" />
      </ListCard>
    </div>
  );
}
