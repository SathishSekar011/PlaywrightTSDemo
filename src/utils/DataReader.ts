import * as fs from 'fs';
import * as path from 'path';
import csv from 'csv-parser';

export class DataReader {
  /**
   * Read data from a JSON file
   * @param filePath - Path to the JSON file
   * @returns Parsed JSON data
   */
  static readJson<T>(filePath: string): T {
    try {
      const absolutePath = path.resolve(filePath);
      const data = fs.readFileSync(absolutePath, 'utf-8');
      return JSON.parse(data) as T;
    } catch (error) {
      throw new Error(`Failed to read JSON file: ${filePath}. Error: ${error}`);
    }
  }

  /**
   * Read data from a CSV file
   * @param filePath - Path to the CSV file
   * @returns Promise that resolves to array of objects
   */
  static async readCsv<T = any>(filePath: string): Promise<T[]> {
    return new Promise((resolve, reject) => {
      const results: T[] = [];
      const absolutePath = path.resolve(filePath);

      fs.createReadStream(absolutePath)
        .pipe(csv())
        .on('data', (data: T) => results.push(data))
        .on('end', () => resolve(results))
        .on('error', (error: any) => reject(new Error(`Failed to read CSV file: ${filePath}. Error: ${error}`)));
    });
  }

  /**
   * Write data to a JSON file
   * @param filePath - Path to the JSON file
   * @param data - Data to write
   */
  static writeJson(filePath: string, data: any): void {
    try {
      const absolutePath = path.resolve(filePath);
      const jsonData = JSON.stringify(data, null, 2);
      fs.writeFileSync(absolutePath, jsonData, 'utf-8');
    } catch (error) {
      throw new Error(`Failed to write JSON file: ${filePath}. Error: ${error}`);
    }
  }

  /**
   * Get all files in a directory with specific extension
   * @param dirPath - Directory path
   * @param extension - File extension (e.g., '.json', '.csv')
   * @returns Array of file paths
   */
  static getFilesByExtension(dirPath: string, extension: string): string[] {
    try {
      const absolutePath = path.resolve(dirPath);
      return fs.readdirSync(absolutePath)
        .filter(file => file.endsWith(extension))
        .map(file => path.join(absolutePath, file));
    } catch (error) {
      throw new Error(`Failed to read directory: ${dirPath}. Error: ${error}`);
    }
  }
}