// setting up ThemeContext to manage light/dark mode across the app
import React, {createContext, useContext, useEffect,useState} from "react";

const ThemeContext = createContext();
// store theme preference in localStorage and apply it on load
export function ThemeProvider ({children}) {
  // Initialize theme state with localStorage value or system preference 
  const [theme, setTheme] = useState(()=>{
      //cheack for stored user preference 
      // select theme based on system preference if no stored value
    try {
      // get stored theme from localStorage
        const storedTheme = localStorage.getItem('theme');
      // return stored theme or system preference
        if(storedTheme) {
          // cheach for dark or light value by query string "(prefers-color-scheme: dark)"
          // use window.matchMedia  to check system preference
          //          هل نظام الجهاز (Windows, macOS, Android, iOS) مفعّل عليه Dark Mode بشكل افتراضي؟

          // إذا الجهاز عامِل Dark Mode → القيمة true

          // إذا Light Mode → القيمة false
          // prefers-color-scheme: (from chrome to adapt with setting )dark is a CSS media feature that is used to detect if the user has requested a dark color theme.
          window.matchMedia("(prefers-color-scheme: dark)").matches ? 'dark' : 'light';
        }
      } catch (error) {
        return 'light';
      }
    });
    // manage side effects when theme changes and monitor system preference changes
  useEffect(()=>{
    // apply theme to document root
    const root= document.documentElement;
    // toggle dark class based on theme state
    if(theme ==='dark') root.classList.add('dark'); // if dark mode is active set dark class and tailwind will apply dark styles
    else root.classList.remove('dark');
    try {
      // store theme preference in localStorage
      localStorage.setItem('theme', theme);
    } catch (error) {
      // log error if unable to store theme preference
      console.error("Could not store theme preference", error);
  } }
  , [theme]); // apply theme changes to document root and store in localStorage

//  track system theme changes and update theme state accordingly if no user preference is set
  useEffect(()=>{
    // listen for system theme changes
  const mediaQuery = window.matchMedia?.("(prefers-color-scheme: dark)");
//  event handler for system theme changes
  const handleChange = (e) => {
    // only change if user hasn't set a preference (i.e no saved loaclStorage)
    if(!localStorage.getItem('theme')) {
      // update theme state based on system preference
      setTheme(e.matches ? 'dark' : 'light');
    };
  }
  // add event listener for system theme changes
    mediaQuery?.addEventListener('change', handleChange);
    // cleanup event listener on unmount
    return ()=> mediaQuery?.removeEventListener?.('change', handleChange);
}
, []);
// toggle function to switch themes
const toggle= ()=>{
  setTheme((prev)=> (prev ==='dark' ? 'light' : 'dark'));
}
// provide theme context to children components
return(
  <ThemeContext.Provider value={{theme , setTheme , toggle}}>
    {children}
  </ThemeContext.Provider>
);

}
export const useTheme = ()=> useContext(ThemeContext);
