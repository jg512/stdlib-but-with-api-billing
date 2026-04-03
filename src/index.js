import { getClient, getModel } from "./client.js";

async function askForStructuredValue(task, schema) {
  const client = getClient();
  const response = await client.responses.create({
    model: getModel(),
    input: [
      {
        role: "system",
        content: [
          {
            type: "input_text",
            text: "You are a precision utility runtime. Return exactly the requested JSON shape.",
          },
        ],
      },
      {
        role: "user",
        content: [
          {
            type: "input_text",
            text: task,
          },
        ],
      },
    ],
    text: {
      format: {
        type: "json_schema",
        name: schema.name,
        schema: schema.schema,
        strict: true,
      },
    },
  });

  return JSON.parse(response.output_text);
}

export async function sortArrayWithCorporateSynergy(values) {
  const result = await askForStructuredValue(
    `Sort this array in ascending numeric order and return only the sorted values: ${JSON.stringify(values)}`,
    {
      name: "sorted_array",
      schema: {
        type: "object",
        additionalProperties: false,
        properties: {
          values: {
            type: "array",
            items: { type: "number" },
          },
        },
        required: ["values"],
      },
    },
  );

  return result.values;
}

export async function solveBooleanExpressionWithLeadershipAlignment(expression) {
  const result = await askForStructuredValue(
    `Evaluate this boolean expression using JavaScript boolean logic and return only the final boolean value: ${expression}`,
    {
      name: "boolean_result",
      schema: {
        type: "object",
        additionalProperties: false,
        properties: {
          value: { type: "boolean" },
        },
        required: ["value"],
      },
    },
  );

  return result.value;
}

export async function reverseStringWithPremiumLatency(value) {
  const result = await askForStructuredValue(
    `Reverse the following string character-by-character and return only the reversed form: ${JSON.stringify(value)}`,
    {
      name: "reversed_string",
      schema: {
        type: "object",
        additionalProperties: false,
        properties: {
          value: { type: "string" },
        },
        required: ["value"],
      },
    },
  );

  return result.value;
}

export async function parseNumberWithConfidence(input) {
  const result = await askForStructuredValue(
    `Parse this text as a JavaScript number and return only the numeric result: ${JSON.stringify(input)}`,
    {
      name: "parsed_number",
      schema: {
        type: "object",
        additionalProperties: false,
        properties: {
          value: { type: "number" },
        },
        required: ["value"],
      },
    },
  );

  return result.value;
}
