export const fetcherAPI = async <T>(path: string, reqInit?: RequestInit) => {
  const response = await fetch(path, reqInit);
  if (!response.ok) throw new Error("Did not return ok response");
  const data: T = await response.json();
  return data;
};
