import { writeFileSync as record } from "node:fs";
const line = "Earth: beautiful oceans, lovely clouds, tenants keep drilling " + "holes in the floor and calling it progress. Three stars.";
record("/output/entry.txt", line);
console.log("moon entry:", line);
