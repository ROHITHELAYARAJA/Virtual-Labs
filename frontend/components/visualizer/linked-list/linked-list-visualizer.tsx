"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MarkdownContent } from "@/components/shared/markdown-content"
import { LinkedListDisplay } from "@/components/visualizer/linked-list/linked-list-display"
import { LinkedListControls } from "@/components/visualizer/linked-list/linked-list-controls"
import { LinkedListOperations } from "@/components/visualizer/linked-list/linked-list-operations"
import { MultiLangCodeViewer } from "@/components/visualizer/code/multi-lang-code-viewer"
import { useLinkedList } from "@/hooks/use-linked-list"
import { ListType } from "./types"

const LIST_TYPES: { value: ListType; label: string; subtitle: string }[] = [
  { value: 'SLL', label: 'SLL', subtitle: 'Singly Linked' },
  { value: 'DLL', label: 'DLL', subtitle: 'Doubly Linked' },
  { value: 'CSLL', label: 'CSLL', subtitle: 'Circular Singly' },
  { value: 'CDLL', label: 'CDLL', subtitle: 'Circular Doubly' },
]

const LINKED_LIST_CODE_SNIPPETS = {
  java: `// Java Singly & Doubly Linked List Node Implementation
public class SinglyLinkedList<T> {
    public static class Node<T> {
        T data;
        Node<T> next;
        Node(T data) {
            this.data = data;
            this.next = null;
        }
    }

    private Node<T> head = null;

    public void insertFront(T val) {
        Node<T> newNode = new Node<>(val);
        newNode.next = head;
        head = newNode;
    }

    public void insertBack(T val) {
        Node<T> newNode = new Node<>(val);
        if (head == null) {
            head = newNode;
            return;
        }
        Node<T> curr = head;
        while (curr.next != null) curr = curr.next;
        curr.next = newNode;
    }

    public void deleteFront() {
        if (head != null) head = head.next;
    }

    public void reverse() {
        Node<T> prev = null, curr = head;
        while (curr != null) {
            Node<T> next = curr.next;
            curr.next = prev;
            prev = curr;
            curr = next;
        }
        head = prev;
    }
}`,
  python: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

class LinkedList:
    def __init__(self):
        self.head = None

    def insert_front(self, val):
        new_node = ListNode(val, self.head)
        self.head = new_node

    def insert_back(self, val):
        new_node = ListNode(val)
        if not self.head:
            self.head = new_node
            return
        curr = self.head
        while curr.next:
            curr = curr.next
        curr.next = new_node

    def delete_front(self):
        if self.head:
            self.head = self.head.next

    def reverse(self):
        prev = None
        curr = self.head
        while curr:
            nxt = curr.next
            curr.next = prev
            prev = curr
            curr = nxt
        self.head = prev`,
  cpp: `#include <iostream>

template <typename T>
struct Node {
    T data;
    Node* next;
    Node(T val) : data(val), next(nullptr) {}
};

template <typename T>
class LinkedList {
private:
    Node<T>* head = nullptr;

public:
    void insertFront(T val) {
        Node<T>* newNode = new Node<T>(val);
        newNode->next = head;
        head = newNode;
    }

    void insertBack(T val) {
        Node<T>* newNode = new Node<T>(val);
        if (!head) {
            head = newNode;
            return;
        }
        Node<T>* curr = head;
        while (curr->next) curr = curr->next;
        curr->next = newNode;
    }

    void reverse() {
        Node<T>* prev = nullptr;
        Node<T>* curr = head;
        while (curr) {
            Node<T>* next = curr->next;
            curr->next = prev;
            prev = curr;
            curr = next;
        }
        head = prev;
    }
};`,
  javascript: `class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
  }

  insertFront(val) {
    const newNode = new Node(val);
    newNode.next = this.head;
    this.head = newNode;
  }

  insertBack(val) {
    const newNode = new Node(val);
    if (!this.head) {
      this.head = newNode;
      return;
    }
    let curr = this.head;
    while (curr.next) curr = curr.next;
    curr.next = newNode;
  }

  reverse() {
    let prev = null;
    let curr = this.head;
    while (curr) {
      const next = curr.next;
      curr.next = prev;
      prev = curr;
      curr = next;
    }
    this.head = prev;
  }
}`,
  typescript: `export class ListNode<T> {
  data: T;
  next: ListNode<T> | null = null;
  prev?: ListNode<T> | null = null;

  constructor(data: T) {
    this.data = data;
  }
}

export class LinkedList<T> {
  head: ListNode<T> | null = null;

  insertFront(val: T): void {
    const newNode = new ListNode(val);
    newNode.next = this.head;
    this.head = newNode;
  }

  insertBack(val: T): void {
    const newNode = new ListNode(val);
    if (!this.head) {
      this.head = newNode;
      return;
    }
    let curr = this.head;
    while (curr.next) curr = curr.next;
    curr.next = newNode;
  }

  reverse(): void {
    let prev: ListNode<T> | null = null;
    let curr = this.head;
    while (curr) {
      const next: ListNode<T> | null = curr.next;
      curr.next = prev;
      prev = curr;
      curr = next;
    }
    this.head = prev;
  }
}`
};

interface LinkedListVisualizerProps {
  content?: React.ReactNode
}

export function LinkedListVisualizer({ content }: LinkedListVisualizerProps) {
  return (
    <div className="container mx-auto space-y-5 min-w-0">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="space-y-1 min-w-0">
          <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-slate-500 dark:text-slate-400 font-semibold">
            <span className="inline-flex items-center gap-1" aria-hidden="true">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4F46E5]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#059669]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#D97706]" />
            </span>
            <span>Core Data Structure</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight font-heading text-[#0F172A] dark:text-[#F8FAFC]">
            Linked List
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Pointer-connected nodes across singly, doubly, and circular layouts.
          </p>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap font-mono text-[11px] shrink-0">
          <span className="px-2 py-0.5 rounded-md bg-indigo-50 text-[#4F46E5] border border-indigo-200/80 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-400/25 font-semibold">
            SLL · DLL
          </span>
          <span className="px-2 py-0.5 rounded-md bg-amber-50 text-[#B45309] border border-amber-200/80 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-400/25 font-semibold">
            CSLL · CDLL
          </span>
        </div>
      </header>

      <Tabs defaultValue="SLL" className="w-full space-y-5">
        <div className="overflow-x-auto pb-1">
          <TabsList className="inline-flex h-10 w-auto min-w-max items-center gap-1 rounded-lg bg-slate-100/90 dark:bg-slate-900 p-1 border border-slate-200/90 dark:border-slate-800">
            {LIST_TYPES.map(type => (
              <TabsTrigger
                key={type.value}
                value={type.value}
                title={type.subtitle}
                className="px-3.5 py-1.5 text-xs font-mono font-semibold rounded-md text-slate-600 dark:text-slate-400 data-[state=active]:bg-white dark:data-[state=active]:bg-slate-800 data-[state=active]:text-[#4F46E5] dark:data-[state=active]:text-indigo-300 data-[state=active]:shadow-xs"
              >
                {type.label}
              </TabsTrigger>
            ))}
            <span className="mx-1 h-4 w-px bg-slate-200 dark:bg-slate-700" aria-hidden="true" />
            <TabsTrigger
              value="code"
              className="px-3.5 py-1.5 text-xs font-semibold rounded-md text-slate-600 dark:text-slate-400 data-[state=active]:bg-white dark:data-[state=active]:bg-slate-800 data-[state=active]:text-[#059669] dark:data-[state=active]:text-emerald-300 data-[state=active]:shadow-xs whitespace-nowrap"
            >
              Multi-Lang Code
            </TabsTrigger>
            <TabsTrigger
              value="explanation"
              className="px-3.5 py-1.5 text-xs font-semibold rounded-md text-slate-600 dark:text-slate-400 data-[state=active]:bg-white dark:data-[state=active]:bg-slate-800 data-[state=active]:text-[#B45309] dark:data-[state=active]:text-amber-300 data-[state=active]:shadow-xs"
            >
              Info
            </TabsTrigger>
          </TabsList>
        </div>

        {LIST_TYPES.map(type => (
          <TabsContent key={type.value} value={type.value} className="mt-0 space-y-5">
            <LinkedListContent type={type.value} />
          </TabsContent>
        ))}

        <TabsContent value="code" className="mt-0 space-y-6">
          <MultiLangCodeViewer
            title="Linked List Implementation (SLL, DLL, Circular)"
            subtitle="Pointer/Reference based dynamic memory chain operations in Java, Python, and C++."
            snippets={LINKED_LIST_CODE_SNIPPETS}
          />
        </TabsContent>

        <TabsContent value="explanation" className="mt-0 prose dark:prose-invert max-w-none">
          <MarkdownContent content={content} />
        </TabsContent>
      </Tabs>
    </div>
  )
}

function LinkedListContent({ type }: { type: ListType }) {
  const {
    list,
    operations,
    animationState,
    isAnimating,
    insertFront,
    insertBack,
    deleteFront,
    deleteBack,
    reverse,
    search,
    clear,
    loadSample,
  } = useLinkedList(type)

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
      <div className="xl:col-span-4 space-y-4">
        <LinkedListControls
          onInsertFront={insertFront}
          onInsertBack={insertBack}
          onDeleteFront={deleteFront}
          onDeleteBack={deleteBack}
          onReverse={reverse}
          onSearch={search}
          onClear={clear}
          onSample={loadSample}
          isAnimating={isAnimating}
          isEmpty={!list.head}
        />
        <LinkedListOperations operations={operations} />
      </div>
      <div className="xl:col-span-8 min-w-0">
        <LinkedListDisplay
          list={list}
          highlightedNodes={animationState.highlightedNodes}
          message={animationState.message}
          onSample={loadSample}
        />
      </div>
    </div>
  )
}