import { randomUUID } from "crypto";
import { readFile, writeFile, readdir } from "original-fs";
import {join, dirname, } from "path"
import { TextDecoder } from "util";

export function JsonModel(table) {
  this.table = table;
  this.getPath = ()=>{
    return join(dirname("./JsonModel.js"), "public/JsonDatabase/" + this.table + "/");
  }
  this.findById = async (id) => {
    return new Promise((res, rej) => {
      readFile(
         this.getPath() + obj.id + ".json",
        (err, data) => {
          if (err) {
            rej(null);
          }
          res(data);
        }
      );
    });
  };
  this.findAll = () => {
    return new Promise((res, rej) => {
      readdir(this.getPath(), (err, files) => {
        if (err) rej(err);
        res(files);
      });
    }).then((files) => {
      const something = [];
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
    }).then((filesContents)=>{
      return filesContents.map((fileContent)=>{
        return this.uint8ArrayToObj(fileContent.value);
      })
    });
  };
  this.delete = async(obj) => {
  }
  this.crupdate = async (obj) => {
    return new Promise((res, rej) => {
      writeFile(
        this.getPath() + randomUUID() + ".json",
        JSON.stringify(obj),
        (err, data) => {
          if (err) {
            throw new Error("error writing to file");
          }
          res(1);
        }
      );
    });
  };
  this.uint8ArrayToObj = (uint8Array)=>{
        const decoder = new TextDecoder();
        const jsonString = decoder.decode(uint8Array);
        const obj = JSON.parse(jsonString);
        return obj;
  }
}
