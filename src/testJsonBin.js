import axios from "axios";

const BIN_URL = import.meta.env.VITE_JSONBIN_URL;
const API_KEY = import.meta.env.VITE_JSONBIN_KEY;

export async function testJsonBin() {
  try {
    const res = await axios.get(BIN_URL, {
      headers: { "X-Master-Key": API_KEY },
    });
    console.log("✅ Connected:", res.data);
  } catch (err) {
    console.error("❌ Connection failed:", err.response?.data || err.message);
  }
}
