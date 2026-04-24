import Joi, { ObjectSchema } from "joi";

const signUpSchema: ObjectSchema = Joi.object({
  role: Joi.number().min(1).max(2).required(),
  fullName: Joi.string().min(4).max(20).required(),
  email: Joi.string()
    .email({
      minDomainSegments: 2,
      tlds: { allow: ["com", "net"] },
    })
    .required(),
  password: Joi.string().min(5).max(15).required(),
});

export default signUpSchema;
