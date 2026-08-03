import api from "./api";

export async function forgotPassword(
  email: string
) {
  const csrf = await api.get("/csrf");

  const response = await api.post(
    "/auth/forgot-password",
    {
      email,
    },
    {
      headers: {
        "x-csrf-token":
          csrf.data.csrfToken,
      },
    }
  );

  return response.data;
}

export async function resetPassword(
  token: string,
  password: string
) {
  const csrf = await api.get("/csrf");

  const response = await api.post(
    "/auth/reset-password",
    {
      token,
      password,
    },
    {
      headers: {
        "x-csrf-token":
          csrf.data.csrfToken,
      },
    }
  );

  return response.data;
}