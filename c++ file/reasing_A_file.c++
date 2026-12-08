#include<iostream>
#include<fstream>
#include<string>

using namespace std;

int main(){
    ifstream in("hello.txt");
    string m;
    getline(in,m);
    cout<<m<<"\n";
    getline(in,m);
    cout<<m;
    in.close();
    return 0;
}