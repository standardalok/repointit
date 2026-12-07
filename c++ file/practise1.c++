#include<iostream>
#include<string>

using namespace std;

class Student{
    int roll;
    string name;
    
    private: 
        int id;
    public:
        Student(int r,string n){
            roll=r;
            name=n;
        }

        void setters(int f){
            id=f;
        }
        
        void getter(){
            cout << "Id is " << id << endl;
        } 

        int show(){
            cout << "The Roll No. Of " << name <<" is " << roll << endl;
            return 0;
        }
        ~Student(){
            cout<<"The object is destroyed" << endl;
        }
    };

int main(){
    Student s1(1,"Alok");
    s1.show();
    s1.setters(60);
    s1.getter();
    return 0;
}