const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

const LATEST = {
  version: "1.0.1",
  androidBundle:
    "https://github.com/bhavesh-trentium/ota-server/releases/download/v1.0.1/android-1.0.1.js",
  iosBundle:
    "https://github.com/bhavesh-trentium/ota-server/releases/download/v1.0.1/ios-1.0.1.js",
  mandatory: false,
};

app.get("/", (req, res) => {
  res.send("OTA Server Running 🚀");
});

app.get("/update", (req, res) => {
  const { version, platform } = req.query;

  if (!version || !platform) {
    return res.status(400).json({ error: "Missing version/platform" });
  }

  if (version !== LATEST.version) {
    return res.json({
      updateAvailable: true,
      version: LATEST.version,
      bundleUrl: platform === "ios" ? LATEST.iosBundle : LATEST.androidBundle,
      mandatory: LATEST.mandatory,
    });
  }

  return res.json({ updateAvailable: false });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
