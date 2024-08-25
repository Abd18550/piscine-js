export const getArchitects = () => {
    const architects = Array.from(document.getElementsByTagName('a'));
    const nonArchitects = Array.from(document.querySelectorAll(':not(a)'));
    return [architects, nonArchitects];
  };
  
  export const getClassical = () => {
    const [architects] = getArchitects();
    const classicalArchitects = architects.filter(architect =>
      architect.classList.contains('classical')
    );
    const nonClassicalArchitects = architects.filter(architect =>
      !architect.classList.contains('classical')
    );
    return [classicalArchitects, nonClassicalArchitects];
  };
  
  export const getActive = () => {
    const [classicalArchitects] = getClassical();
    const activeClassicalArchitects = classicalArchitects.filter(architect =>
      architect.classList.contains('active')
    );
    const nonActiveClassicalArchitects = classicalArchitects.filter(architect =>
      !architect.classList.contains('active')
    );
    return [activeClassicalArchitects, nonActiveClassicalArchitects];
  };
  
  export const getBonannoPisano = () => {
    const [activeClassicalArchitects] = getActive();
    const bonannoPisanoElement = document.getElementById('BonannoPisano');
    const remainingArchitects = activeClassicalArchitects.filter(
      architect => architect.id !== 'BonannoPisano'
    );
    return [bonannoPisanoElement, remainingArchitects];
  };