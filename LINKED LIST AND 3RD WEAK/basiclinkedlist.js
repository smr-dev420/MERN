class Node{
    constructor(data){
        this.data = data; 
        this.next = null;
    }
}
//creating nodes
const node1 = new Node(50);
const node2 = new Node(60);
const node3 = new Node(70);
//linking nodes
node1.next = node2;
node2.next = node3;

console.log(node1.data); 
console.log(node1.next.data); 
console.log(node1.next.next.data); 
console.log(node2.next.data);