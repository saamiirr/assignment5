const mysql2 = require("mysql2");
const express = require("express");
const { error } = require("console");
const app = express();
const port = 3000;
const db = mysql2.createConnection({
  host: "127.0.0.1",
  port: 3306,
  user: "root",
  password: "",
  database: "assignment5",
  multipleStatements: true,
});

db.connect((error) => {
  if (error) {
    console.log("Fail to connect on DB");
  } else {
    console.log("DB Connected success");
  }
});
app.use(express.json());

//1
app.post("/createdb", (req, res, next) => {
  const sqlQuery = `
  create table suppliers(
    supplierId int auto_increment primary key,
    supplierName text,
    contactNumber text
    );
    `;

  const sqlQuery2 = `create table products(
  productId int auto_increment primary key,
  productName text,
  price decimal(10,2),
  stockQuantity int ,
  supplierId int ,
  foreign key (supplierId) references suppliers(supplierId)
    );`;

  const sqlQuery3 = `create table sales(
    saleId int auto_increment primary key,
    productId int ,
    QuantitySold int,
    saleDate date,
      foreign key (productId) references products(productId)
);`;

  db.execute(sqlQuery, (error, data, fields) => {
    if (error) {
      return res.status(500).json({ message: "server error", error });
    }

    db.execute(sqlQuery2, (error, data, fields) => {
      if (error) {
        return res.status(500).json({ message: "server error", error });
      }
      db.execute(sqlQuery3, (error, data, fields) => {
        if (error) {
          return res.status(500).json({ message: "server error", error });
        }
        return res.status(201).json({ message: "db created", data });
      });
    });
  });
});

//2
app.patch("/createcategory", (req, res, next) => {
  const sqlQuery = `alter table products 
                    add category text`;

  db.execute(sqlQuery, (error, data, fields) => {
    if (error) {
      return res.status(500).json({ message: "server error", error });
    }
    return res.status(201).json({ message: "column created", data });
  });
});

//3
app.delete("/deletecategory", (req, res, next) => {
  const sqlQuery = `alter table products 
                    drop column category`;

  db.execute(sqlQuery, (error, data, fields) => {
    if (error) {
      return res.status(500).json({ message: "server error", error });
    }
    return res.status(200).json({ message: "column deleted", data });
  });
});

//4
app.patch("/changecontact", (req, res, next) => {
  const sqlQuery = `alter table suppliers 
                    modify contactNumber varchar(15)`;

  db.execute(sqlQuery, (error, data, fields) => {
    if (error) {
      return res.status(500).json({ message: "server error", error });
    }
    return res.status(200).json({ message: "contact number changed", data });
  });
});

//5
app.patch("/addnotnull", (req, res, next) => {
  const sqlQuery = `alter table products 
                    modify productName text not null`;

  db.execute(sqlQuery, (error, data, fields) => {
    if (error) {
      return res.status(500).json({ message: "server error", error });
    }
    return res.status(200).json({ message: "not null added", data });
  });
});

//6.a
app.post("/addfreshfoods", (req, res, next) => {
  const { supplierName, supplierContactNumber } = req.body;
  console.log(supplierName, supplierContactNumber);
  const sqlQuery = `insert into suppliers(supplierName, contactNumber) values(?,?)`;
  db.execute(
    sqlQuery,
    [supplierName, supplierContactNumber],
    (error, data, fields) => {
      if (error) {
        return res.status(500).json({ message: "server error", error });
      }

      return res.status(201).json({ message: "fresh foods added", data });
    }
  );
});

// 6 .b

app.post("/addproduct", (req, res, next) => {
  const { productName, price, stockQuantity, supplierId } = req.body;
  console.log({ productName, price, stockQuantity, supplierId });
  const sqlQuery = `insert into products(productName, price , stockQuantity,supplierId) values(?,?,?,?)`;
  db.execute(
    sqlQuery,
    [productName, price, stockQuantity, supplierId],
    (error, data, fields) => {
      if (error) {
        return res.status(500).json({ message: "server error", error });
      }

      return res.status(201).json({ message: "product added", data });
    }
  );
});

//6 .c

app.post("/addsale", (req, res, next) => {
  const { quantitySold, saleDate, productId } = req.body;
  console.log({ quantitySold, saleDate, productId });
  const sqlQuery = `insert into sales(QuantitySold, saleDate,productId) values(?,?,?)`;
  db.execute(
    sqlQuery,
    [quantitySold, saleDate, productId],
    (error, data, fields) => {
      if (error) {
        return res.status(500).json({ message: "server error", error });
      }

      return res.status(201).json({ message: "sale added", data });
    }
  );
});

//7.
app.patch("/updatebrid", (req, res, next) => {
  const sqlQuery = `update products set price = 25.00 where productId=2`;
  db.execute(sqlQuery, (error, data, fields) => {
    if (error) {
      return res.status(500).json({ message: "server error", error });
    }

    return res.status(200).json({ message: "brid updated", data });
  });
});

//8.
app.delete("/deleteeggs", (req, res, next) => {
  const sqlQuery = `delete from products where productId=3`;
  db.execute(sqlQuery, (error, data, fields) => {
    if (error) {
      return res.status(500).json({ message: "server error", error });
    }

    return res.status(200).json({ message: "eggs deleted", data });
  });
});

// 9.
app.get("/totalquantity", (req, res, next) => {
  const sqlQuery = `select productName, sum(sales.QuantitySold) as totalQuantitySold from products join sales on sales.productId = products.productId`;

  db.execute(sqlQuery, (error, data, fields) => {
    if (error) {
      return res.status(500).json({ message: "server error", error });
    }
    return res.status(200).json({ message: "total quantity sold", data });
  });
});

// 10.
app.get("/maxstock", (req, res, next) => {
  const sqlQuery = `select * from products order by stockQuantity desc limit 1`;
  db.execute(sqlQuery, (error, data, fields) => {
    if (error) {
      return res.status(500).json({ message: "server error", error });
    }
    return res.status(200).json({ message: "max stock", data });
  });
});

// 11.
app.get("/startf", (req, res, next) => {
  const sqlQuery = `select * from suppliers where supplierName like 'F%'`;
  db.execute(sqlQuery, (error, data, fields) => {
    if (error) {
      return res.status(500).json({ message: "server error", error });
    }
    return res.status(200).json({ message: "start with F", data });
  });
});

//12.
app.get("/neversold", (req, res, next) => {
  const sqlQuery = `select * from products left join sales on products.productId=sales.productId where sales.QuantitySold is null`;
  db.execute(sqlQuery, (error, data, fields) => {
    if (error) {
      return res.status(500).json({ message: "server error", error });
    }
    return res.status(200).json({ message: "never sold", data });
  });
});

//13.
app.get("/allsales", (req, res, next) => {
  const sqlQuery = `select sales.saleDate , products.productName from sales left join products on products.productId=sales.productId`;
  db.execute(sqlQuery, (error, data, fields) => {
    if (error) {
      return res.status(500).json({ message: "server error", error });
    }
    return res.status(200).json({ message: "all sales", data });
  });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
