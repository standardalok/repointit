#include<stdio.h>
#include<stdlib.h>

typedef struct Node{
    int data;
    struct Node *nxt;
}Node;

Node *A=NULL;

void Traversing_linked_list(Node *tmp){
    Node *W=tmp;
    while(W!=NULL){
        printf("%d",W->data);
        W = W->nxt;
    }
}

int main(){
    Node *temp=(Node *)malloc(sizeof(Node));
    temp->data=2;
    temp->nxt=NULL;
    A=temp;
    Traversing_linked_list(A);
    free(temp);
    return 0;
}