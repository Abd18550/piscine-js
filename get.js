function get(src, path) {
    let key=path.split('.');
    for (let i of key){
      src=src[i]
      if (src==undefined){
        return undefined
      }
    }
    return src
}