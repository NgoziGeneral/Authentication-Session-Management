import api from "./api";

export async function changePassword(
  currentPassword: string,
  newPassword: string,
  confirmPassword: string
) {
  // Get CSRF token
  const csrf = await api.get("/csrf");

  const response = await api.post(
    "/auth/change-password",
    {
      currentPassword,
      newPassword,
      confirmPassword,
    },
    {
      headers: {
        "x-csrf-token": csrf.data.csrfToken,
      },
    }
  );

  return response.data;
}