#include <stdio.h>
#include <stdlib.h>

struct node {
    int data;
    struct node *prev, *next;
};
struct node *head = NULL;

void insertBegin(int x) {
    struct node *n = (struct node*)malloc(sizeof(struct node));
    n->data = x; n->prev = NULL; n->next = head;
    if (head != NULL) head->prev = n;
    head = n;
}

void insertEnd(int x) {
    struct node *n = (struct node*)malloc(sizeof(struct node));
    n->data = x; n->next = NULL;
    if (head == NULL) { n->prev = NULL; head = n; return; }
    struct node *t = head;
    while (t->next != NULL) t = t->next;
    t->next = n; n->prev = t;
}

void deleteNode(int x) {
    struct node *t = head;
    while (t != NULL && t->data != x) t = t->next;
    if (t == NULL) { printf("Not found\n"); return; }
    if (t->prev != NULL) t->prev->next = t->next; else head = t->next;
    if (t->next != NULL) t->next->prev = t->prev;
    free(t);
}

void display() {
    for (struct node *t = head; t != NULL; t = t->next) printf("%d ", t->data);
}