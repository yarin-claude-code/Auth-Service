import Joi, { StringSchema } from "joi";

const tokenSchema: StringSchema = Joi.string().required();

export default tokenSchema;
