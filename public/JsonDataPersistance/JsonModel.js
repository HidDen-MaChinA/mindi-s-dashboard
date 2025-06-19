import { randomUUID } from "crypto";
import { readFile, writeFile, readdir } from "original-fs";
import {join, dirname, } from "path"
import { TextDecoder } from "util";
import { app } from "electron";

export function JsonModel(table) {
  this.table = table;
  this.getPath = ()=>{
    return join(app.getAppPath(), "public/JsonDatabase/" + this.table + "/");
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
    }).then((data)=>{
      return this.uint8ArrayToObj(data)
    });
  };
  this.findByIds = (ids) =>{
      return Promise.allSettled(
        ids.map((id) => {
          return this.findById(id);
        })
      ).then((all)=>{
        return all.map((each)=>{
          each.value
        })
      });
  }
  this.findAll = () => {
    return new Promise((res, rej) => {
      readdir(this.getPath(), (err, files) => {
        if (err) rej(err);
        res(files);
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
    }).then((filesContents)=>{
      return filesContents.map((fileContent)=>{
        return this.uint8ArrayToObj(fileContent.value);
      })
    });
  };
  this.delete = async(obj) => {
  }
  this.crupdate = async (obj) => {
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
