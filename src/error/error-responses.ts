const responseErrorTypes = {
  PASSWORDS_NOT_MATCHED: {
    status: 401,
    name: "סיסמאות לא תואמות !",
    message: "הסיסמאות לא תואמות , נסה שוב בבקשה",
  },
  REFRESH_TOKEN_EXPIRES: {
    status: 403,
    name: "היכנס שוב!",
    message: "היכנס שוב בבקשה לאתר",
  },
  USER_ALREADY_EXISTS: {
    status: 400,
    name: "המשתמש כבר קיים במערכת",
    message: "המשתמש כבר קיים , נסה עם אימייל אחר",
  },
  VALIDATION_FAILED: {
    status: 400,
    name: "אימות הנתונים בשדות לא צלח",
    message: "שלח נתונים מתאימים",
  },
  UPDATE_ITEM_NOT_EXISTS: {
    status: 500,
    name: "updateItemNotExistsError",
    message: "Failed to update item because it does not exists",
  },
  GET_ITEM_NOT_EXISTS: {
    status: 404,
    name: "המשתמש לא נמצא",
    message: "המשתמש לא נמצא , מוזמנים להירשם או להתחבר עם מייל אחר",
  },
  BAD_REQUEST: {
    status: 400,
    name: "badRequest",
    message: "Bad request",
  },
  FORBIDDEN: {
    status: 403,
    name: "אין גישה",
    message: "המשתמש לא רשאי לבצע פעולה זו",
  },
  USER_NOT_LOGGED_IN: {
    status: 403,
    name: "המשתמש אינו מחובר לאתר",
    message: "המשתמש לא רשאי לבצע פעולה זו",
  },
  GENERIC: {
    status: 500,
    name: "אירעה שגיאה",
    message: "אירעה שגיאה , נסה מאוחר יותר בבקשה",
  },
};

module.exports = responseErrorTypes;

export default responseErrorTypes;
