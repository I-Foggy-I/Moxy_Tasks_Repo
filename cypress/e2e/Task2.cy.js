describe("Request test", () => {

    it("List users", () => {
    cy.request({
        method: "GET",
        url: "https://reqres.in/api/users?page=2",
        headers: {
            'x-api-key' : 'reqres-free-v1'
        },
    }).should((response) => {
        //expect(response.status).to.eq(200); //HTTP successful response

        expect(response.body.total).to.eq(12); //expected value of property "total" is 12

        //expected value of property "last_name" of first 2 users
        expect(response.body.data[0]).to.have.property('last_name', 'Lawson');
        expect(response.body.data[1]).to.have.property('last_name', 'Ferguson');

        expect(response.body.data).to.have.length(response.body.total); //expected length in response body (in array data[]) is compared to value in property "total"
        });
    });


    // Test case to create new user with POST method
    it("Add user", () => {

        cy.request({
            method: "POST",
            url: "https://reqres.in/api/users",
            headers: {
                'x-api-key' : 'reqres-free-v1'
            },
            body: {
                name: "morpheus",
                job: "leader"
            }
        }).should((response) => {
            expect(response.status).to.eq(201); //HTTP response code - user created successfully

            expect(response.body).to.have.property('id'); //there was new ID crated for user
            
            expect(response.body).to.have.property('createdAt'); //there was new ID crated for user
        })
        

        ////////*** Data driven test + response time check ***/ ////////

        // read data from a .json file
        cy.readFile('cypress/e2e/test_User.json').then((data) => {  
            //cy.log(JSON.stringify(data));
        
            const MAX_RESPONSE_TIME = 100; // constant for max response time in ms

            let start = 0;

            //loop through all records of user list
            for (let i = 0; i < data.length; i++) {

                start = Date.now(); //time when request is sent
                cy.log("Set start time: " + start);

                cy.request({
                    method: "POST",
                    url: "https://reqres.in/api/users",
                    headers: {
                        'x-api-key' : 'reqres-free-v1'
                    },
                    body: {
                        name: data[i].name,
                        job: data[i].job
                    }
                }).should((response) => {
                    expect(response.status).to.eq(201); //HTTP response code - user created successfully

                    expect(Date.now() - start).to.be.at.most(MAX_RESPONSE_TIME); // request duration should be less than or equal to defined response time
                })
            }
        });
    });
})