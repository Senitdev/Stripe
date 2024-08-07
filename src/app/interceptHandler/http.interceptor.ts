import { HttpInterceptorFn } from '@angular/common/http';

export const httpInterceptor: HttpInterceptorFn = (req, next) => {
//let mytoken=localStorage.getItem('token');
//let date=localStorage.getItem('date');
//let heure=localStorage.getItem('time');
let dateActu=new Date();
var token="eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJ0ZXN0MSIsImV4cCI6MTcyNTcxMjQwNCwiaWF0IjoxNzIwNTI4NDA0LCJzY29wZSI6IlJPTEVfQURNSU4ifQ.wIjQYDSX5L_XmYFNF2exfpLo8wU8aUsu8s2e6XscwbYckD2YwVNOhhDqEHLMflmFMkANnXqNZi6ADEN6GXJM-A";
//Clone the request and set the new header in one step.
  const authReq = req.clone({
    setHeaders: { Authorization: "Bearer "+token }
  });
  return next(authReq);
};
