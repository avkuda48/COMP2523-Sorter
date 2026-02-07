import { ISortable } from "./interfaces";

export class NumberGroup implements ISortable{
    data: number[]

    constructor(data: number[]){
        this.data = data
    }

    get length(): number {
        return this.data.length;
    }

    swap( leftPos: number, rightPos: number) {
        const temp = this.data[leftPos];
        this.data[leftPos] = this.data[rightPos];
        this.data[rightPos] = temp
        return this.data
    }

    compare(leftPos: number, rightPos: number): boolean {
        if(this.data[leftPos] > this.data[rightPos]){
            return true
        } else {
            return false
        }
    }
}

export class CharacterGroup {
    data: string;

    constructor(data: string){
        this.data = data
    }

    get length(): number {
        return this.data.length
    }

    swap(leftPos: number, rightPos: number) {
        let split = this.data.split('')
        const temp = split[leftPos];
        split[leftPos] = split[rightPos];
        split[rightPos] = temp
        return this.data = split.join('');
    }

    compare(leftPos: number, rightPos: number): boolean {
        return (
            this.data[leftPos].toLowerCase() > this.data[rightPos].toLowerCase()
        );

        //false = characters are in correct order
    }
}

export class Node {
    next: Node | null = null;
    data: number;
    constructor(data: number) {
        this.data = data;
    }
}

export class LinkedListGroup implements ISortable {
    head: Node | null = null;

  // Create Node out of data and attach to end of list
    add(data: number): void {
        const node = new Node(data);
        if (!this.head) {
            this.head = node;
        return;
    }

        let tail = this.head;
        while (tail.next) {
            tail = tail.next;
        }
        tail.next = node;
    }

    get length(): number {
        let count = 0;
        let node: Node | null = this.head;
        while (node) {
            count++;          
            node = node.next; 
        }

        return count;
    }

 // Convenience method that returns a Node at a given index
    at(index: number): Node {
        if (!this.head) {
            throw new Error("Error: Index out of bounds");
    }
    let counter = 0;
    let node: Node | null = this.head;
    while (node) {
        if (counter === index) {
        return node;
        }
        counter++;
        node = node.next;
    }
    throw new Error("Error: Index out of bounds");
    }

    //is this legal (´･ω･`)? what data type is in the node idk
    compare(leftPos: number, rightPos: number): boolean {
    const leftNode = this.at(leftPos)
    const rightNode = this.at(rightPos)
    return leftNode.data > rightNode.data
    }

    //idk how to even test if this works but?
    swap(leftPos: number, rightPos: number): void {
        const leftNode = this.at(leftPos);
        const rightNode = this.at(rightPos);
        const temp = leftNode.data;
        leftNode.data = rightNode.data;
        rightNode.data = temp;
    }

    print(): void {
        if (!this.head) {
        return;
    }
    let node: Node | null = this.head;
    while (node) {
        console.log(node.data);
        node = node.next;
    }
    }
}