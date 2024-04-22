


        const mysql = require('mysql');

        // Create a connection to the database
        const db = mysql.createConnection({
          host: 'localhost',  // using localhost as specified
          user: 'root',        // root user as specified
          password: 'root',    // password as specified
          database: 'uzeliebstaging'  // the specified database
        });
        
        // Connect to the database
        db.connect(err => {
          if (err) throw err;
          console.log('Connected to the database successfully!');
        });
        
        // Data to insert
        const data = [
          [
            1,
            3,
            3,
            null,
            "visited in last 91 days",
            null,
            '{"conditions":[{"type":"visitedStatus","value":1,"visitType":1,"visitDurationType":1,"visitSinceDate":"90","start":"2023-03-16","end":"2023-06-14"}],"limit":"50","order":1}',
            "[124]",
            '{"date":"2024-04-16 17:23:36","count":11,"business_id":3,"business_name":"Namuna Beauty - Cypress","user_id":284,"user_name":"Mahima"}',
            150,
            "2023-03-02 13:12:01",
            "2024-04-16 17:23:36"
          ],
            [
                3,
                75,
                37,
                2,
                "Eyebrows",
                "customers who have purchased eyebrows",
                '{"conditions":[{"type":"purchased","start":"","end":"","list":[{"id":31,"title":"[Waxing] Eyebrows","serviceID":31,"categoryID":8,"type":"service"}]}],"limit":"50","order":1}',
                null,
                '{"date":"2023-03-05 16:06:23","count":101,"business_id":3,"business_name":"Namuna Beauty - Cypress","user_id":150,"user_name":"Kritan Banstola"}',
                150,
                "2023-03-03 05:12:21",
                "2023-03-05 16:06:24"
            ],
            [
                4,
                3,
                3,
                null,
                "Test Search",
                "test desc",
                '{"conditions":[{"type":"visitedStatus","value":1,"visitType":1,"visitDurationType":1,"visitSinceDate":"91","start":"2022-12-26","end":"2023-03-27"},{"type":"purchased","start":"","end":"","list":[{"id":32,"title":"[Threading] Upper Lip","serviceID":32,"categoryID":7,"type":"service"}]}],"limit":"50","order":1}',
                null,
                '{"date":"2023-03-27 09:34:01","count":9,"business_id":3,"business_name":"Namuna Beauty - Cypress","user_id":150,"user_name":"Kritan Banstola"}',
                150,
                "2023-03-03 05:37:03",
                "2023-03-27 09:34:07"
            ],
         
          // Add additional rows as necessary
        ];
        
        // Prepare the SQL command for inserting multiple rows
        const sql = `INSERT INTO customersegments (id, business_id, network_id, parent_id, name, description, query_parameters, editors, last_searched, created_by, created_at, updated_at) VALUES ?`;
        
        // Insert data into the database
        db.query(sql, [data], (err, result) => {
          if (err) throw err;
          console.log('Data inserted successfully!', result);
        });
        
        // Close the connection
        db.end();
        