function WindowsManager(){
    this.windowsOpened = [];
    this.createWindow = (windowToBeCreated) => {
        const index = this.windowsOpened.findIndex((value)=>value.id === windowId);
        console.log(this.windowsOpened);
        if(index>=0){
            return null;
        }else{
            this.windowsOpened.push({
                id: windowToBeCreated.getWindowId(),
                window: windowToBeCreated.create()
            })
            
        }
    };
    this.removeWindow = (windowToBeRemoved) => {
        const index = this.windowsOpened.findIndex((value)=>value.id === windowToBeRemoved.getWindowId());
        if(index<0){
            return 0;
        }
        this.windowsOpened.splice(index, 1);
        return 1;
    }
}

module.exports = {
    WindowsManager: WindowsManager
}
