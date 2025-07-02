import { randomUUID } from "crypto";
import { readFile, writeFile, readdir, unlinkSync, unlink  } from "original-fs";
import {join, dirname, } from "path"
import { TextDecoder } from "util";
import { app } from "electron";

export class JsonModel <T> {
  private table;
  constructor(table:string){
    this.table = table;
  }
  private getPath = ()=>{
    if(this.table.match("../")){
      throw new Error("attempt to write file outside bound");
    }
    return join(app.getAppPath(), "public/JsonDatabase/" + this.table + "/");
  }
  public findById = async (id:string) => {
    return new Promise((res, rej) => {
      readFile(
         this.getPath() + id + ".json",
        (err, data) => {
          if (err) {
            rej(null);
          }
          res(data);
        }
      );
    }).then((data)=>{
      return this.uint8ArrayToObj(data as Uint8Array) as T
    });
  };
  public findByIds = (ids: string[]) =>{
      return Promise.allSettled(
        ids.map((id) => {
          return this.findById(id);
        })
      ).then((all)=>{
        return all.map((each)=>{
          if(each.status === "fulfilled"){
            return each.value;
          }
        }).filter((each)=>each !=undefined );
      });
  }

  public findAll = () : Promise<T[]> => {
    return new Promise<string[]>((res, rej) => {
      readdir(this.getPath(), (err, files) => {
        if (err) rej(err);
        res(files as string[]);
      });
    }).then((files) => {
      return Promise.allSettled(
        files.map((file) => {
          return new Promise((res, rej) => {
            readFile(this.getPath() + file, (err, data) => {
              if (err) rej(err);
              res(data);
            });
          });
        })
      );
    }).then<T[]>((filesContents)=>{
      return filesContents.map((fileContent)=>{
        if(fileContent.status === "fulfilled"){
          return this.uint8ArrayToObj(fileContent.value as Uint8Array) as T;
        }
      }).filter(each=>each) as T[];
    });
  };

  public delete = (obj: T & {id: string}) => {
    return new Promise((res, rej) => {
      unlink(this.getPath() + obj.id + ".json", (err) => {
        if (err) {
          rej(err)
        }
        res("file deleted")
      });
    });
  }
  public crupdate = async (obj: T & {id: string}) => {
    let id;
    let fileName;
    if(!obj.id){
      id = randomUUID();
      obj.id = id
      fileName = id + ".json";
    }else{
      fileName = obj.id + ".json";
    }
    
    return new Promise((res, rej) => {
      writeFile(
        this.getPath() + fileName,
        JSON.stringify(obj),
        (err) => {
          if (err) {
            throw new Error("error writing to file");
          }
          res(1);
        }
      );
    });
  };
  public uint8ArrayToObj = (uint8Array:Uint8Array)=>{
        const decoder = new TextDecoder();
        const jsonString = decoder.decode(uint8Array);
        const obj = JSON.parse(jsonString);
        return obj;
  }
}
