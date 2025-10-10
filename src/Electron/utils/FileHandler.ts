import { randomUUID } from "crypto";
import { join } from "path";
import { readFile, writeFile } from "original-fs";
import { app } from "electron";

export class FileHandler {
  private getPath(){
    return join(app.getAppPath(), "public/images/products/"); 
  }
  async saveFile(extension: string, file: ArrayBuffer) : Promise<string> {
    const name = randomUUID() + "." + extension;
    const toSave = new Uint8Array(file);
    return await new Promise((res, rej)=>{
        writeFile(this.getPath() + name, toSave, {flag: "w"}, (e)=>{
            rej(e)
        });
        res(name);
    })
  }
  async loadFile(fileName: string){
    return await new Promise<Buffer>((res, rej) => {
      readFile(this.getPath() + fileName, (err, data) => {
        if(err){
            rej(err)
        }
        res(data)
      });
    });
  }
  constructor() {}
}
