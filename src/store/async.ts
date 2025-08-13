export function fakeApiCall<T>(data: T, errorRate = 0): Promise<T> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < errorRate) {
        reject(new Error("An unknown error occurred"));
      } else {
        resolve(data);
      }
    }, 1000);
  });
}
