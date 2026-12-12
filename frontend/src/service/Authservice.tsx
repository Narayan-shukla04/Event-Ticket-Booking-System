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

export type AuthUser = {
  _id: string;
  name: string;
  email: string;
  role: string;
};

type CurrentUserResponse = {
  success: boolean;
  message: string;
  user: AuthUser;
};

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
  currentUser: async () => {
    return axiosInstance.get<CurrentUserResponse>("/auth/getme");
  },
  logout: async () => {
    return axiosInstance.post("/auth/logout");
  }
};
