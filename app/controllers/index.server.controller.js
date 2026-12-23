exports.render = function (req, res) {

    const studentName = "Maxwell Johnson";
    const headerTitle = "The MEAN stack";
    const meanDefinitions = ["MongoDB: A NoSQL document oriented database that stores data as JSON like documents",
        "Express: A web application framework that handles server-side logic and request handling for Node.js",
        "Angular: A front-end JavaScript framework developed by Google for building interactive user interfaces", 
        "Node.js: A JavaScript environment that developers use for running server-side code outside of a web browser"
    ];

    res.render("index", {
        studentName: studentName,
        headerTitle: headerTitle,
        meanDefinitions: meanDefinitions
    });

};
