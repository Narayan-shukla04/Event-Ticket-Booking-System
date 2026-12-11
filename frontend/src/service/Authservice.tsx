import axiosInstance from "../api/axios.instance";

type LoginFields = {
  email: string;
  password: string;
};
type RegisterFields = {
  name: string;
  email: string;
  dob: string;
  password: string;
}
export const authService = {
  login: async ({ email, password } :LoginFields) => {
    return axiosInstance.post("/auth/login", { email, password });
  },

  register: async ({ name, email, dob, password }: RegisterFields) => {
    return axiosInstance.post("/auth/register", {
      name,
      email,
      dob,
      password,
    });
  },
};
