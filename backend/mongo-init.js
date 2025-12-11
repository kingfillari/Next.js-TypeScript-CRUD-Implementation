db.createUser({
  user: "crud_user",
  pwd: "crud_password",
  roles: [
    {
      role: "readWrite",
      db: "crud_db"
    }
  ]
});

db.createCollection("items");