class Node {
  constructor(val = 0, next = null) {
    this.val = val;
    this.next = next;
  }
}

class MyLinkedList {
  constructor() {
    this.size = 0;
    this.head = null;
  }

  get(index) {
    if (index < 0 || index >= this.size) return -1;
    let counter = 0;
    let curr = this.head;
    while (counter < index) {
      curr = curr.next;
      counter++;
    }
    return curr.val;
  }

  addAtHead(val) {
    const newNode = new Node(val);
    newNode.next = this.head;
    this.head = newNode;
    this.size++;
  }

  addAtTail(val) {
    if (this.size === 0) {
      this.addAtHead(val);
    } else {
      let curr = this.head;
      while (curr.next) {
        curr = curr.next;
      }
      const newNode = new Node(val);
      curr.next = newNode;
      this.size++;
    }
  }

  addAtIndex(val, index) {
    if (index < 0 || index > this.size) return;
    if (index === 0) this.addAtHead(val);
    else if (index === this.size) this.addAtTail(val);
    else {
      let curr = this.head;
      let counter = 0;
      while (counter < index - 1) {
        curr = curr.next;
        counter++;
      }
      const newNode = new Node(val);
      newNode.next = curr.next;
      curr.next = newNode;
      this.size++;
    }
  }

  deleteAtIndex(index) {
    if (index < 0 || index >= this.size) return;
    if (index === 0) {
      this.head = this.head.next;
    } else {
      let curr = this.head;
      let counter = 0;
      while (counter < index - 1) {
        curr = curr.next;
        counter++;
      }
      curr.next = curr.next.next;
    }
    this.size--;
  }
}
