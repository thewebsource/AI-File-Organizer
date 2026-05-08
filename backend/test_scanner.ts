import { ScannerService } from "./src/services/scanner.service";
import path from "path";

async function test() {
  const scanner = new ScannerService();
  const testDir = path.join(process.cwd(), "test_scan");
  console.log(`Scanning directory: ${testDir}`);

  try {
    const files = await scanner.scanDirectory(testDir);
    console.log("Found files:");
    files.forEach((f) => console.log(`- ${f.path}`));

    const expectedFiles = ["file1.txt", "file2.txt", "file3.txt"];
    const foundNames = files.map((f) => f.name);

    const success =
      expectedFiles.every((name) => foundNames.includes(name)) &&
      !foundNames.includes("ignored.txt") &&
      !foundNames.includes(".hidden_file");

    if (success) {
      console.log(
        "\nVerification SUCCESS: All expected files found, ignored files skipped."
      );
    } else {
      console.log(
        "\nVerification FAILED: Missing files or found ignored files."
      );
    }
  } catch (error) {
    console.error("Error during scan:", error);
  }
}

test();
