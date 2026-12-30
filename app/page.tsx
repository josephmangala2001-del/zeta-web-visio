import HomePage from "./HomePage";
import { getShowcase } from "./mentors/liveCoaches";

export const revalidate = 600;

export default async function Page() {
  const { featured } = await getShowcase();
  return <HomePage mentor={featured} />;
}
