import Link from "next/link";

export function PracticeCTA({promptId}: {promptId:string}) {
  return <Link className="pen-primary mt-4" href={"/writing/lesson/"+promptId}>精读并练习这道题 →</Link>;
}
