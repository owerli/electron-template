export default function getRandomizedArray(count: number): Array<number> {

  const arr: Array<number> = []

  for (let i = 0; i < count; i++) arr.push(Math.round(Math.random() * 10000))

  return arr

}