import { Dataset } from "../../types.ts";
import { readNumbers } from "../../reader.ts";

export function solution(dataset: Dataset, part: 1 | 2) {
  const data = readNumbers(1, dataset)
  const duplicateCounter = new Map<number, number>()

  data.forEach(n => {
    if (!duplicateCounter.has(n)) {
      duplicateCounter.set(n, 1)
      return;
    }
    let newCounter = Number(duplicateCounter.get(n)) + 1
    duplicateCounter.set(n, newCounter)
  })


  let result = [...duplicateCounter.entries()]
  .toSorted((a: [number, number],b: [number, number]) => b[1] - a[1])
  .slice(part === 1 ? 3: -3)
  .reduce((acc, [value]) => acc * value, 1)


  console.log(result)
}
