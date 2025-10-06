Prerequisities
------------
- install node.js
- install npm
- update execution policies if you cant run scripts from command line
- install cypress via npm
- clone gitHub repo:  https://github.com/I-Foggy-I/Moxy_Tasks_Repo.git


Test description
-----------------
UI test cases:

- login without password
- login withou name
- incorrect combination of name and password
- ncorrect combination of name and password

API test cases:  

- list users
- optional bonus 1
- add user
- optional bonus 2

Test execution  
------------------
Without UI:

    npx cypress run --browser browserName

- available browsers - chrome, firefox, edge, electron (default)

With UI:

    npx cypress open


Test report:
--------------------
- index.html is generated automaticaly
- stored in \cypress\reports
