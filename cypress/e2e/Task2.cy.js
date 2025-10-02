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

    it("Optional bonus 1", () => {
    cy.request({
        method: "GET",
        url: "https://reqres.in/api/users?page=2",
        headers: {
            'x-api-key' : 'reqres-free-v1'
        },
    }).should((response) => {

        /* BONUS - check data types*/
        expect(response.body.page).to.be.a('number');
        expect(response.body.per_page).to.be.a('number');
        expect(response.body.total).to.be.a('number');
        expect(response.body.total_pages).to.be.a('number');
        expect(response.body.data).to.be.an('array');
        expect(response.body.data[0]).to.be.an('object');
        expect(response.body.data[0].id).to.be.an('number');
        expect(response.body.data[0].email).to.be.a('string');
        expect(response.body.data[0].first_name).to.be.a('string');
        expect(response.body.data[0].last_name).to.be.a('string');
        expect(response.body.data[0].avatar).to.be.a('string');
        expect(response.body.support).to.be.an('object');
        expect(response.body.support.url).to.be.a('string');
        expect(response.body.support.text).to.be.a('string');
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
            data.forEach((user) => {
                cy.then(() => {

                    start = Date.now(); //time when request is sent
                    cy.log("Set start time: " + start);

                    cy.request({
                        method: "POST",
                        url: "https://reqres.in/api/users",
                        headers: {
                            'x-api-key' : 'reqres-free-v1'
                        },
                        body: {
                            name: user.name,
                            job: user.job
                        }
                    }).should((response) => {
                        expect(response.status).to.eq(201); //HTTP response code - user created successfully

                        expect(Date.now() - start).to.be.at.most(MAX_RESPONSE_TIME); // request duration should be less than or equal to defined response time
                    })
                });
            });
        });
    });

    const userSchema = {
        name: "string",
        job: "string",
        id: "string", //returned ID is string (?) as i.e. "109", not a value
        createdAt: "string"
    };
    
    it("Optional bonus 2", () => {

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

            //expect(response.body.id).to.be.jsonSchema(userSchema); //tried to use jsonSchema from plugin
            
            Object.keys(userSchema).forEach((key) => {
            expect(response.body).to.have.property(key);
            expect(typeof response.body[key], `Property '${key}' should be a ${userSchema[key]}`)
            .to.eq(userSchema[key]);
            });
        });
    });
})