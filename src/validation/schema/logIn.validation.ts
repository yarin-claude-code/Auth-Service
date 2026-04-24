import Joi, { ObjectSchema } from "joi";

const loginSchema: ObjectSchema = Joi.object({
  email: Joi.string()
    .email({
      minDomainSegments: 2,
      tlds: { allow: ["com", "net"] },
    })
    .required(),
  password: Joi.string().min(5).max(15).required(),
});

export default loginSchema;
