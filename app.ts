import { ISortable } from "./interfaces";
import { LinkedListGroup, NumberGroup } from "./classes";
import { CharacterGroup } from "./classes";
import { Node } from "./classes";
import { LinkedListGroup } from "./classes";

class SortUtil {
    collection: ISortable;

    constructor(collection: ISortable) {
        this.collection = collection;
    }

    sort(): void {
        const { length } = this.collection;
        let isSorted = false;
        let lastUnsorted = length - 1;
        while (!isSorted) {
        isSorted = true;
        for (let i = 0; i < lastUnsorted; i++) {
            if (this.collection.compare(i, i+1)) {
                this.collection.swap(i, i+1)
                isSorted = false;
            }
        }
        lastUnsorted--;
        }
    }
}

let numbers = new NumberGroup([7,2,4,9])
const sorter1 = new SortUtil(numbers)
sorter1.sort();
console.log(numbers.data)
console.log(`-----------------------`)

let chars = new CharacterGroup(`akfpSH`)
const sorter2 = new SortUtil(chars)
sorter2.sort();
console.log(chars.data)
console.log(`-----------------------`)

let linked = new LinkedListGroup()
linked.add(21)
linked.add(-36)
linked.add(5)

const sorter3 = new SortUtil(linked)
sorter3.sort();
linked.print();
console.log(`-----------------------`)


