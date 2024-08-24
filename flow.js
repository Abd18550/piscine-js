const flow =(funcs)=>{
    return (... args) =>{
      return funcs.reduce((acc,func,index)=>{
        return index === 0 ? func(...acc):func(acc);
      },args);
    };
  }