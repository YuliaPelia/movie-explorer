import {
  loadItem,
  loadList,
  removeItem,
  saveItem,
} from "../utils/storage";

/*
  НАВЧАЛЬНИЙ МОК, а не справжній захист.
  Роль сервера та бази даних тут грає localStorage, тому користувач може
  змінити будь-що через DevTools. У реальному проєкті паролі, сесії та права
  перевіряє сервер. Функції асинхронні, як справжні запити, тож згодом їх
  можна замінити на fetch, не чіпаючи компоненти.
*/

const USERS_KEY = "mockUsers";
const SESSION_KEY = "mockSession";
const SESSION_LIFETIME = 7 * 24 * 60 * 60 * 1000; // 7 днів
const RESPONSE_DELAY = 600;

export const DEMO_CREDENTIALS = {
  email: "alex@example.com",
  password: "demo-movies",
};

// Помилка, текст якої можна показати користувачу
export class AuthError extends Error {}

const wait = () =>
  new Promise((resolve) => setTimeout(resolve, RESPONSE_DELAY));

const toHex = (bytes) =>
  Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");

const createRandomId = () =>
  toHex(crypto.getRandomValues(new Uint8Array(16)));

// Навіть у моку не зберігаємо пароль відкритим текстом.
// На сервері для цього беруть повільні алгоритми: bcrypt або argon2
const hashPassword = async (password, salt) => {
  if (!crypto.subtle) {
    throw new AuthError("Accounts work only on localhost or over HTTPS.");
  }
  const data = new TextEncoder().encode(salt + password);
  return toHex(new Uint8Array(await crypto.subtle.digest("SHA-256", data)));
};

const normalizeEmail = (email) => email.trim().toLowerCase();

const createUser = async ({ name, email, password, watchedMovies = 0 }) => {
  const salt = createRandomId();
  return {
    id: createRandomId(),
    name: name.trim(),
    email: normalizeEmail(email),
    status: "Movie lover",
    watchedMovies,
    salt,
    passwordHash: await hashPassword(password, salt),
  };
};

// Назовні віддаємо користувача без даних про пароль
const toPublicUser = ({ salt, passwordHash, ...user }) => user;

const getUsers = async () => {
  const users = loadList(USERS_KEY);
  if (users.some(({ email }) => email === DEMO_CREDENTIALS.email)) {
    return users;
  }
  const demoUser = await createUser({
    ...DEMO_CREDENTIALS,
    name: "Alex",
    watchedMovies: 12,
  });
  const usersWithDemo = [...users, demoUser];
  saveItem(USERS_KEY, usersWithDemo);
  return usersWithDemo;
};

const startSession = (user) => {
  saveItem(SESSION_KEY, {
    userId: user.id,
    expiresAt: Date.now() + SESSION_LIFETIME,
  });
  return toPublicUser(user);
};

export const register = async ({ name, email, password }) => {
  await wait();
  const users = await getUsers();
  if (users.some((user) => user.email === normalizeEmail(email))) {
    throw new AuthError("An account with this email already exists.");
  }
  const user = await createUser({ name, email, password });
  saveItem(USERS_KEY, [...users, user]);
  return startSession(user);
};

export const login = async ({ email, password }) => {
  await wait();
  const users = await getUsers();
  const user = users.find((item) => item.email === normalizeEmail(email));
  const isValid =
    user && (await hashPassword(password, user.salt)) === user.passwordHash;
  // Не уточнюємо, що саме неправильне, щоб не підказувати чужі email
  if (!isValid) {
    throw new AuthError("Wrong email or password.");
  }
  return startSession(user);
};

export const logout = () => {
  removeItem(SESSION_KEY);
};

// Відновлює користувача після перезавантаження сторінки
export const getCurrentUser = () => {
  const session = loadItem(SESSION_KEY);
  if (!session) return null;

  const user = loadList(USERS_KEY).find(({ id }) => id === session.userId);
  if (!user || !(session.expiresAt > Date.now())) {
    logout();
    return null;
  }
  return toPublicUser(user);
};
