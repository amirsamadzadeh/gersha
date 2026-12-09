import { notFound } from "next/navigation";

// unknown urls land here, so the 404 page is rendered inside the site layout
export default function CatchAllPage() {
  notFound();
}