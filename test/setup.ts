/**
 * Every in-process test starts on an empty machine: no token variables, no gh, glab, tea, cafe,
 * origin or cf on PATH, and empty config dirs, `~/.config/origin-cli` included. Set directly, not
 * through `vi.stubEnv`, so a test's `vi.unstubAllEnvs()` comes back here instead of to the
 * developer's real environment.
 */

import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const home = mkdtempSync(join(tmpdir(), "credentials-test-"));

for (const key of [
  "GH_TOKEN",
  "GITHUB_TOKEN",
  "GH_ENTERPRISE_TOKEN",
  "GITHUB_ENTERPRISE_TOKEN",
  "GH_CONFIG_DIR",
  "GITLAB_TOKEN",
  "GL_TOKEN",
  "GITLAB_PAT",
  "GITLAB_HOST",
  "GITEA_TOKEN",
  "GITEA_INSTANCE_URL",
  "GITEE_TOKEN",
  "GITEE_ACCESS_TOKEN",
  "GITEE_API_BASE",
  "SRHT_TOKEN",
  "BITBUCKET_TOKEN",
  "BITBUCKET_API_TOKEN",
  "BITBUCKET_EMAIL",
  "AZURE_DEVOPS_EXT_PAT",
  "AZURE_DEVOPS_EXT__DEFAULTS_ORGANIZATION",
  "AZURE_DEVOPS_EXT_CONFIG_DIR",
  "AZURE_DEVOPS_EXT__CONFIG_DIR",
  "PUSHIN_TOKEN",
  "PUSHIN_URL",
  "PUN_CONFIG_DIR",
  "CURSOR_AUTH_TOKEN",
  "CURSOR_API_KEY",
  "CURSOR_ORIGIN_ENDPOINT",
  "CAFE_TOKEN",
  "CAFE_HOST",
  "CAFE_AUTH_FILE",
  "CAFE_CREDENTIAL_FILE",
  "TANGLED_HANDLE",
  "TANGLED_PASSWORD",
  "TANGLED_PDS_URL",
  "RAD_HOME",
  "RAD_PASSPHRASE",
  "CLOUDFLARE_API_TOKEN",
  "AGNTN_CLOUDFLARE_ACCOUNT_ID",
  "CLOUDFLARE_ACCOUNT_ID",
]) {
  delete process.env[key];
}
process.env.PATH = home;
process.env.HOME = home;
process.env.XDG_CONFIG_HOME = home;
process.env.AZURE_CONFIG_DIR = home;
