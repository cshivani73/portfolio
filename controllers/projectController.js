
export const getProjects = (req, res) => {
    console.log("Get project call");
    res.json([
      {
        id: 1,
        name: "Task Manager API",
        description: "Node.js + JWT Authentication + MYSQL",
      },
      {
        id: 2,
        name: "React E-Commerce",
        description: "React + Redux full frontend",
      }
    ]);
  };

