#include<iostream>
#include<string>
#include<fstream>

using namespace std;

int main(){
    ofstream g("hello.txt");
    g<<"hi alok gupta"<<endl;
    g<<25<<endl;
    g.close();
    return 0;
}