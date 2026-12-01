import { readFileSync } from "node:fs"
import { Dataset } from "./types.ts"

const inputFolder = "./input"
export function readNumbers(day: number, dataset: Dataset) {
  const file = `${inputFolder}/day${day}/${dataset}.txt`

  return readFileSync(file)
    .toString()
    .split("\n")
    .map(item => item.trim())
    .filter(item => item)
    .map(item => Number(item))

}
