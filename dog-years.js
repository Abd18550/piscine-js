const planetyears={
    earth:1.0 ,
    mercury:0.2408467 ,
    venus:0.61519726 ,
    mars :1.8808158 ,
    jupiter :11.862615,
    saturn : 29.447498,
    uranus:84.016846,
    neptune :164.79132,
  }
  const earthyearinseconds = 31557600.0
  function dogYears (planet, dogYears){
    const res = (dogYears / (planetyears[planet]*earthyearinseconds)) * 7
    return parseFloat(res.toFixed(2));
  }