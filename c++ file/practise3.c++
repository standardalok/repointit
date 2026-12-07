#include<iostream>
#include<string>

using namespace std;

class School{
    public:
    virtual void name()=0;
    virtual void second_name(){
        cout << "name" << endl;
    };
};

class Student:public School{
    public:
    void name(){
        cout << "Student is learning" << endl;
    }
};

int main(){
    School *p = new Student();
    p->name(); 
    return 0;
}