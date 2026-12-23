import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { canLogIn } from "../site/auth.js";

test("a wrong account can't log in", async () => {
  assert.equal(await canLogIn("nobody@example.com", "wrong"), false);
});

test("the login page has its form", async () => {
  const html = await readFile(new URL("../site/index.html", import.meta.url), "utf8");
  for (const part of ['name="email"', 'name="password"', 'type="submit"', "/login.js"]) assert.ok(html.includes(part), part);
});
