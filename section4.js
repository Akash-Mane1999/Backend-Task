//1
//db.users.insertOne({
// name: "Akash",
//  email: "akash@gmail.com",
//  age: 22
//});

//2.1
//db.users.find();

//2.2
//db.users.findOne({ email: "akash@gmail.com" });

//2.3
/*db.users.updateOne(
  { email: "akash@gmail.com" },
  { $set: { name: "Akash Mane" } }
);*/

//2.4
//db.users.deleteOne({ email: "akash@gmail.com" });

//3
//Use findOne() when you need a single document and want null-checking capability. 
// Use find() when you need multiple documents or want consistent cursor-based processing regardless of result count.
