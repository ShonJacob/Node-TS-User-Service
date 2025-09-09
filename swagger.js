const swaggerJSDoc = require("swagger-jsdoc");

const swaggerDefinition = {
  openapi: "3.0.0",
  info: {
    title: "NodeJS Practice Project",
    version: "1.0.0",
    description:
      "This project is for creating, fetching users, authentication and authorization, upload and download features, and also a cron job",
  },
  components: {
    schemas: {
      ErrorResponse: {
        type: "object",
        properties: {
          status: { type: "string", example: "error" },
          message: { type: "string", example: "Failed to fetch users" },
          details: { type: "string", example: "Database connection failed" },
        },
      },
      User: {
        type: "object",
        properties: {
          userId: { type: "integer", example: 1 },
          firstName: { type: "string", example: "Shon" },
          lastName: { type: "string", example: "Jacob" },
          email: { type: "string", example: "shon@example.com" },
          password: { type: "string", example: "testpass" },
          phoneNumber: { type: "string", example: "971515151373" },
          roles: {
            type: "array",
            items: {
              type: "object",
              properties: {
                name: {
                  type: "string",
                  enum: ["ADMIN", "USER"],
                  example: "USER",
                },
              },
            },
          },
          eid: { type: "string", example: "784123213756286" },
        },
      },
      CreateUser: {
        type: "object",
        properties: {
          userId: { type: "integer", example: 1 },
          firstName: { type: "string", example: "Shon" },
          lastName: { type: "string", example: "Jacob" },
          email: { type: "string", example: "shon@example.com" },
          phoneNumber: { type: "string", example: "971515151373" },
          roles: {
            type: "array",
            items: {
              type: "object",
              properties: {
                name: {
                  type: "string",
                  enum: ["USER"],
                  example: "USER",
                },
              },
            },
          },
          eid: { type: "string", example: "784123213756286" },
        },
      },
    },
  },
};

const options = {
  swaggerDefinition,
  apis: ["./src/controllers/*.ts"], // Path to the API routes in your Node.js application
};

const swaggerSpec = swaggerJSDoc(options);

module.exports = swaggerSpec;
