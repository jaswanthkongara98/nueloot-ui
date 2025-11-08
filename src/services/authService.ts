 export const login = async (credentials: { username: string; password: string }) => {
  return { user: credentials.username };
};