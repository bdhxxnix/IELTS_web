import { readFileSync } from "node:fs";
import { TASK1_PROMPTS, TASK2_PROMPTS } from "./practice-prompts";
import { books, volumes } from "./cambridge";

export const lessons = [...TASK1_PROMPTS, ...TASK2_PROMPTS];
export const examIds = volumes.flatMap(volume => books[volume].tests.flatMap((_,i) =>
  [1,2].map(task => String(volume)+(i+1)+"-"+task)));

export function lessonFor(id: string) {
  const item = lessons.find(p=>p.id===id);
  if (item) {
    const chart = "chartType" in item;
    return { id, label:item.label, task:chart ? 1 : 2, prompt:item.prompt,
      images:chart && item.imageUrl ? [item.imageUrl, ...(id==="map-islip" ? ["/images/writing/task1/map-islip-planned.png"] : [])] : [],
      paragraphs:item.modelAnswer.split("\n\n"), guide:item.contentPageUrl, tip:"" };
  }
  if (!examIds.includes(id)) return null;
  const [paper, task] = id.split("-");
  const data = JSON.parse(readFileSync("public/exam/"+paper+".json","utf8"));
  const [title,tip,...paragraphs] = readFileSync("src/lib/writing-models/"+id+".txt","utf8").trim().split("\n\n");
  return {id, task:Number(task), label:"Task "+task+" · "+title, tip, paragraphs, guide:"",
    prompt:data["w"+task].slice(2).filter((line:string)=>line!=="@chart").join("\n") as string,
    images:task==="1" ? ["/exam/"+paper+".jpg", ...(paper==="202" ? ["/exam/202b.jpg"] : [])] : []};
}
export type Lesson = NonNullable<ReturnType<typeof lessonFor>>;
