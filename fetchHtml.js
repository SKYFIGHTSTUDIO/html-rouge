const fetch = require("node-fetch");

exports.handler = async (event) => {
  const targetUrl = event.queryStringParameters && event.queryStringParameters.url;

  if (!targetUrl) {
    return {
      statusCode: 400,
      body: "Missing ?url parameter"
    };
  }

  try {
    const response = await fetch(targetUrl, {
      redirect: "follow"
    });

    const html = await response.text();

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Access-Control-Allow-Origin": "*"
      },
      body: html
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: "Error fetching URL: " + err.message
    };
  }
};
