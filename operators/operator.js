//Arithmetic Operator
console.log("Arithmetic Operators");
let a=40;
let b=20;
//1) +
c=a+b;
console.log("Addition = "+c);
//2) -
d=a-b;
console.log("Substraction = "+d);
//3) *
e=a*b;
console.log("Multiplication = "+e);
//4) /
f=a/b;
console.log("Division = "+f);
//5) %
g=a%b;
console.log("Modulas = "+g);
//6) ++
h=a++; //Post increment
i=++a; //Pre increment
console.log("Post increment = "+h);
console.log("Pre increment = "+i);
//7) --
j=a++; //Post decrement
k=++a; //Pre decrement
console.log("Post decrement = "+j);
console.log("Post decrement = "+k);
console.log("====================================")
//Assignment Operator
console.log("Assignment Operators");
//1) =
let studentCount=40;
console.log("Student Count (=) = "+studentCount);
//2) +=
studentCount +=5;
console.log("Student Count (+=) = "+studentCount);
//3) -=
studentCount -=10;
console.log("Student Count (-=) = "+studentCount);
//4) *=
studentCount *=10;
console.log("Student Count (*=) = "+studentCount);
//5) /=
studentCount /=5;
console.log("Student Count (/=) = "+studentCount);
//6) %=
studentCount %=3;
console.log("Student Count (/=) = "+studentCount);
console.log("====================================")

//Comparsion Operator
console.log("Comparsion Operators");
let l=20;
let m="20";
let n=20;
let o=25;
//1) ==   (Loose Equality)
//2) ===  (Strict Equality)
//3) <    Less Than
//4) >    Greater Than
//5) <=   Less Than equals to
//6) >=   Greater Than equals to
//7) !=   Not equal
//8) !==  Strictly Not equal

console.log(l==m);
console.log(l===m);
console.log(l==n);
console.log(l===n);
console.log(l<o);
console.log(l>o);
console.log(l<=n);
console.log(l>=o);
console.log(l!=m);
console.log(l!==m);
console.log("====================================")

//Logical Operator
console.log("Logical Operators");
let p=10;
let q=20;
let r=30;

//1) && Logical AND
//2) || Logical OR
//3) !  Logical NOT
console.log (p<q && q>r);
console.log (p<q || r>q);
console.log (!(p<q && r>q));
console.log("====================================")

//Ternary Operator
console.log("Ternary Operators");
//1) ?
let age=11;
let voteingAge=(age>=18)?"Eligible for Voting in India":"Not Eligible for Voting in India";
console.log(voteingAge)
console.log("====================================")