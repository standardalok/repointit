#include<iostream>
#include<string>

using namespace std;

class B;

class A{
    int x;
    public:
    A(int z){
        x=z;
    };
    friend int sum(A,B); 
};
class B{
    int y;
    public:
    B(int w){
        y=w;
    };
    // friend int sum(A,B); 

};

int sum(A a,B b){
    return a.x+b.y;
};

int main(){
    A a{3};
    B b{4};
    cout<<sum(a,b);
    return 0;
}