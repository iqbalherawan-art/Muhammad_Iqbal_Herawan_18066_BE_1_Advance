import db from "../config/db.js";

export const createUserService = async (
  fullname,
  username,
  email,
  password,
  verificationToken
) => {
  const [result] = await db.execute(
    `
    INSERT INTO users
    (fullname, username, email, password)
    VALUES (?, ?, ?, ?)
    `,
    [fullname, username, email, password]
  );

  return result;
};

export const getUserByEmailService = async (email) => {
  const [rows] = await db.execute(
    "SELECT * FROM users WHERE email = ?",
    [email]
  );

  return rows[0];
};

export const getUserByUsernameService = async (username) => {
  const [rows] = await db.execute(
    "SELECT * FROM users WHERE username = ?",
    [username]
  );

  return rows[0];
};

export const createUserServiceWithVerification = async (
  fullname,
  username,
  email,
  password,
  verificationToken
) => {
  const query = `
    INSERT INTO users
    (
      fullname,
      username,
      email,
      password,
      verification_token
    )
    VALUES (?, ?, ?, ?, ?)
  `;

  const [result] = await db.execute(
    query,
    [
      fullname,
      username,
      email,
      password,
      verificationToken,
    ]
  );

  return result;
};

export const getUserByTokenService =
  async (token) => {
    const [rows] = await db.execute(
      `
      SELECT * FROM users
      WHERE verification_token = ?
    `,
      [token]
    );

    return rows[0];
  };


  export const verifyUserService =
  async (token) => {
    const [result] = await db.execute(
      `
      UPDATE users
      SET is_verified = true,
          verification_token = NULL
      WHERE verification_token = ?
    `,
      [token]
    );

    return result;
  };