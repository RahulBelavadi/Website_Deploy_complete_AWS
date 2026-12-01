// Global IT Solution — topics.js
// PART 1: Topics 1-34 (Networking + Linux)
// quiz() helper — must be defined BEFORE ALL_TOPICS is built
function quiz(qid, question, options, correctIdx) {
  var opts = options.map(function(opt, i){
    return '<button class="quiz-option" data-qid="' + qid + '" data-correct="' + (i === correctIdx ? 'true':'false') + '" onclick="answerQuiz(this)">' + opt + '</button>';
  }).join('');
  return '<div class="interview-box" data-quiz="' + qid + '">' +
    '<div class="label">🎯 Interview Quiz</div>' +
    '<p><strong>Q:</strong> ' + question + '</p>' + opts +
    '<div class="quiz-result"></div></div>';
}

const CATEGORIES = [
  { key:'IT Fundamentals', icon:'🖥️', color:'#f97316', desc:'Computer hardware, OS installation, troubleshooting tools, disk management, user accounts, and remote support — the absolute basics.' },
  { key:'Networking', icon:'🌐', color:'#6366f1', desc:'IP, subnets, CIDR, DNS, ports, TCP/UDP, firewalls, NAT, VPN, OSI, and troubleshooting.' },
  { key:'Windows Server', icon:'🪟', color:'#0ea5e9', desc:'Installing Windows Server, Active Directory, DNS/DHCP, Group Policy, file sharing, and printer permissions.' },
  { key:'Linux', icon:'🐧', color:'#f59e0b', desc:'Commands, file system, permissions, users, processes, services, packages, logs, and Bash scripting.' },
  { key:'Cloud Fundamentals', icon:'☁️', color:'#06b6d4', desc:'IaaS/PaaS/SaaS, deployment models, regions, AZs, virtualization, and shared responsibility.' },
  { key:'AWS & Azure', icon:'🛠️', color:'#a855f7', desc:'VMs, VPC/VNet, storage, databases, IAM, load balancing, monitoring, backup, and cost.' },
  { key:'Jenkins', icon:'⚙️', color:'#14b8a6', desc:'What is Jenkins, freestyle jobs, Git integration, and auto-build on push — CI/CD essentials.' },
  { key:'Kubernetes', icon:'☸️', color:'#3b82f6', desc:'What is Kubernetes, pods, deployments, services, and deploying a Docker container on K8s.' },
  { key:'Grafana', icon:'📊', color:'#ef4444', desc:'What is monitoring, installing Grafana, connecting to Prometheus, and creating dashboards.' },
  { key:'Tools & Labs', icon:'🧪', color:'#22c55e', desc:'Git, YAML/JSON, Python, Docker, CI/CD, Terraform, and 6 hands-on labs.' },
  { key:'Interview Prep', icon:'🎯', color:'#ec4899', desc:'Curated Q&A, 8-week study plan, and final learning checklist.' }
];

const ALL_TOPICS = [

{ id:'network', section:'Networking', title:'1. What is a Network?', tags:['Beginner','3 min'],
  html:`<div class="def-box"><div class="label">Definition</div><p>A computer network is a group of two or more connected devices that communicate and share data or resources.</p></div>
  <div class="def-box"><div class="label">Example</div><p>Home Wi-Fi connects devices such as laptops, phones and smart TVs through one router. These devices can share internet access and other resources. In an office, computers can share printers and files through a LAN.</p></div>
  <h2>How it works</h2><p>A device sends a request; the network forwards it toward a destination; the destination processes it and sends a response.</p>
  <h2>Network Types</h2><table><thead><tr><th>Type</th><th>Full form / meaning</th></tr></thead><tbody>
  <tr><td>PAN</td><td>Personal Area Network — small network around a person, such as Bluetooth</td></tr>
  <tr><td>LAN</td><td>Local Area Network — a home, office or building network</td></tr>
  <tr><td>WLAN</td><td>Wireless LAN — a LAN using Wi-Fi</td></tr>
  <tr><td>MAN</td><td>Metropolitan Area Network — spans a city or metropolitan area</td></tr>
  <tr><td>WAN</td><td>Wide Area Network — spans large geographical areas</td></tr></tbody></table>
  <p><strong>Cloud connection:</strong> Cloud servers communicate through networks. Networking knowledge helps you configure access and troubleshoot connectivity.</p>` + quiz('nw1','What is a computer network?',['A single computer with internet','A group of connected devices that communicate and share data or resources','A type of operating system','A programming language'],1)},

{ id:'ip', section:'Networking', title:'2. What is an IP Address?', tags:['Beginner','2 min'],
  html:`<div class="def-box"><div class="label">Definition</div><p>An IP address is a logical address assigned to a network interface so it can communicate using the Internet Protocol.</p></div>
  <div class="def-box"><div class="label">Example</div><p>An IP address works like a delivery address for network data. For example, your laptop might use <code>192.168.1.10</code>, while a Google server might use <code>142.250.183.14</code>. When you open Google, data is sent to the server's IP address and the reply comes back.</p></div>
  <h2>Common types</h2><ul><li>IPv4 and IPv6</li><li>Private and public</li><li>Static and dynamic</li></ul>` + quiz('ip1','Why do we need an IP address?',['To make the computer faster','To identify a network interface and help route packets to the destination','To store files locally','To encrypt passwords'],1)},

{ id:'ipv4', section:'Networking', title:'3. What is IPv4?', tags:['Beginner','2 min'],
  html:`<div class="def-box"><div class="label">Definition</div><p>Internet Protocol version 4 uses a 32-bit address written as four decimal octets separated by dots.</p></div>
  <div class="def-box"><div class="label">Example</div><p>A home router might use <code>192.168.1.1</code>, a laptop <code>192.168.1.10</code>, and a phone <code>192.168.1.11</code>. These are IPv4 addresses. IPv6 was introduced to provide a much larger address space.</p></div>` + quiz('ipv4q','IPv4 vs IPv6?',['IPv4 is newer; IPv6 is older','IPv4 uses 32-bit addresses; IPv6 uses 128-bit addresses','Both use 64-bit addresses','IPv4 is only for private networks'],1)},

{ id:'private-ip', section:'Networking', title:'4. Private IP vs Public IP', tags:['Beginner','3 min'],
  html:`<div class="def-box"><div class="label">Definition</div><p><strong>Private IP:</strong> Used within private networks and not globally routable across the public internet.</p><p><strong>Public IP:</strong> Globally routable on the internet, subject to routing and security rules.</p></div>
  <div class="def-box"><div class="label">Example</div><p><strong>Private IP:</strong> Devices inside your home network might use <code>192.168.1.10</code> and <code>192.168.1.11</code>. <strong>Public IP:</strong> Your router uses a public IP to communicate over the internet. NAT allows several private devices to share one public IPv4 address. In cloud systems, databases are often kept private while a public load balancer receives internet traffic.</p></div>
  <h2>Private IPv4 ranges</h2><table><thead><tr><th>Private IPv4 range</th><th>CIDR</th></tr></thead><tbody>
  <tr><td>10.0.0.0 – 10.255.255.255</td><td>10.0.0.0/8</td></tr>
  <tr><td>172.16.0.0 – 172.31.255.255</td><td>172.16.0.0/12</td></tr>
  <tr><td>192.168.0.0 – 192.168.255.255</td><td>192.168.0.0/16</td></tr></tbody></table>
  <p><strong>Cloud tip:</strong> Keep databases and internal servers private unless they genuinely need public access.</p>` + quiz('pip1','Can two devices have the same private IP?',['No, never','Yes, on separate private networks','Only if they use IPv6','Only on the same subnet'],1)},

{ id:'subnet', section:'Networking', title:'5. What is a Subnet?', tags:['Beginner','2 min'],
  html:`<div class="def-box"><div class="label">Definition</div><p>A subnet is a smaller logical network created by dividing a larger IP network into smaller address ranges.</p></div>
  <div class="def-box"><div class="label">Example</div><p>An office can use separate subnets for HR (<code>192.168.1.0/24</code>), IT (<code>192.168.2.0/24</code>) and guest Wi-Fi (<code>192.168.3.0/24</code>). This helps separate their traffic. In a cloud VPC, a public subnet might contain a load balancer, while a private subnet contains application servers.</p></div>
  <p>A subnet is not automatically public or private based only on its IP range; routes and configuration matter.</p>` + quiz('sub1','What is a subnet?',['A type of firewall','A smaller logical network created from a larger IP network','A DNS record','A physical cable'],1)},

{ id:'cidr', section:'Networking', title:'6. CIDR Basics', tags:['Beginner','4 min'],
  html:`<div class="def-box"><div class="label">Definition</div><p>Classless Inter-Domain Routing. CIDR notation shows an IP network and its prefix length, such as <code>192.168.1.0/24</code>.</p></div>
  <div class="def-box"><div class="label">Example</div><p>When creating a cloud network, you choose a CIDR range such as <code>10.0.0.0/16</code>. A smaller subnet inside it could be <code>10.0.1.0/24</code>. The rule <code>0.0.0.0/0</code> represents all IPv4 addresses, so allow it only when that broad access is intended.</p></div>
  <p>In /24, 24 bits are the network portion and 8 bits remain for addresses.</p>
  <table><thead><tr><th>CIDR</th><th>Total IPv4 addresses</th><th>Traditional usable hosts</th></tr></thead><tbody>
  <tr><td>/32</td><td>1</td><td>1 address</td></tr>
  <tr><td>/30</td><td>4</td><td>2</td></tr>
  <tr><td>/29</td><td>8</td><td>6</td></tr>
  <tr><td>/28</td><td>16</td><td>14</td></tr>
  <tr><td>/27</td><td>32</td><td>30</td></tr>
  <tr><td>/26</td><td>64</td><td>62</td></tr>
  <tr><td>/25</td><td>128</td><td>126</td></tr>
  <tr><td>/24</td><td>256</td><td>254</td></tr>
  <tr><td>/16</td><td>65,536</td><td>65,534</td></tr>
  <tr><td>/8</td><td>16,777,216</td><td>16,777,214</td></tr></tbody></table>
  <p><strong>Formula:</strong> Total addresses = 2^(32 − prefix length). For an ordinary IPv4 subnet, traditional usable hosts are often total minus two, for network and broadcast addresses. Special cases such as /31 and /32 differ; cloud providers may reserve additional addresses.</p>
  <p><strong>Example:</strong> <code>10.0.1.0/24</code> covers 10.0.1.0 through 10.0.1.255.</p>` + quiz('cidr1','/24 vs /16 — what is the difference?',['/16 has fewer addresses','/16 has a larger address range because fewer bits are reserved for the network portion','Both have same size','/24 is only for IPv6'],1)},

{ id:'gateway', section:'Networking', title:'7. Gateway and Router', tags:['Beginner','2 min'],
  html:`<div class="def-box"><div class="label">Definition</div><p><strong>Gateway:</strong> A device or network function that provides a path to another network. A default gateway is the next hop used when no more specific route applies.</p><p><strong>Router:</strong> A device that forwards IP packets between networks using a routing table.</p></div>
  <div class="def-box"><div class="label">Example</div><p>Your router at <code>192.168.1.1</code> can be your default gateway. When your laptop sends data to a server outside the home network, it sends the data to the router first. The router then forwards it toward the internet.</p></div>` + quiz('gw1','What is a default gateway?',['A DNS server','The next hop used to reach destinations outside directly connected networks','A firewall rule','A public IP address'],1)},

{ id:'dns', section:'Networking', title:'8. DNS — Domain Name System', tags:['Beginner','3 min'],
  html:`<div class="def-box"><div class="label">Definition</div><p>DNS resolves domain names into records applications can use, including IP addresses.</p></div>
  <div class="def-box"><div class="label">Example</div><p>When you type <code>google.com</code> in a browser, DNS helps find the records associated with that name, including an IP address. It works like looking up a name in a phone book. If DNS has a problem, a website may fail to open by name even when network connectivity is available.</p></div>
  <h2>Record types</h2><table><thead><tr><th>Record</th><th>Purpose</th></tr></thead><tbody>
  <tr><td>A</td><td>Maps a name to an IPv4 address</td></tr>
  <tr><td>AAAA</td><td>Maps a name to an IPv6 address</td></tr>
  <tr><td>CNAME</td><td>Points one name to another name</td></tr>
  <tr><td>MX</td><td>Identifies mail servers</td></tr>
  <tr><td>TXT</td><td>Stores text data, often for verification or email security</td></tr>
  <tr><td>NS</td><td>Identifies authoritative name servers</td></tr>
  <tr><td>PTR</td><td>Used for reverse DNS lookup</td></tr></tbody></table>
  <h2>Commands</h2><div class="cmd-block"><code>nslookup example.com\ndig example.com</code><button class="copy-btn" onclick="copyCmd(this)">📋 Copy</button></div>
  <p>Cloud DNS services include Amazon Route 53 and Azure DNS.</p>` + quiz('dns1','What happens when you type a domain name in a browser?',['The browser sends an email first','Browser resolves DNS, connects to the destination, establishes TLS if HTTPS, and sends an HTTP request','The router restarts','DNS is not used at all'],1)},

{ id:'dhcp', section:'Networking', title:'9. DHCP — Dynamic Host Configuration Protocol', tags:['Beginner','2 min'],
  html:`<div class="def-box"><div class="label">Definition</div><p>DHCP automatically provides network configuration such as IP address, subnet mask, gateway and DNS servers.</p></div>
  <div class="def-box"><div class="label">Example</div><p>When a phone joins Wi-Fi, DHCP can automatically provide its IP address, gateway and DNS settings. This avoids setting each value manually. DHCP can also assign network settings to many office computers.</p></div>
  <h2>DORA process</h2><p><strong>Discover → Offer → Request → Acknowledgment</strong></p>` + quiz('dhcp1','DHCP vs DNS?',['Both do the same thing','DHCP provides network configuration; DNS resolves names to records','DNS gives IP addresses; DHCP resolves names','Neither is used in cloud'],1)},

{ id:'mac-arp', section:'Networking', title:'10. MAC Address and ARP', tags:['Beginner','2 min'],
  html:`<div class="def-box"><div class="label">Definition</div><p><strong>MAC address:</strong> A link-layer address associated with a network interface, for example <code>00:1A:2B:3C:4D:5E</code>. MAC addresses can be changed or randomized.</p><p><strong>ARP:</strong> Address Resolution Protocol discovers the link-layer address associated with a local IPv4 address. If the destination is outside the local subnet, a device usually resolves the gateway's MAC address.</p></div>
  <div class="def-box"><div class="label">Example</div><p>ARP helps a device find the local network MAC address associated with an IPv4 address. For example, a computer can ask which MAC address belongs to <code>192.168.1.20</code>. To reach Google outside the local network, it usually finds the router's MAC address first.</p></div>
  <div class="cmd-block"><code>ip neigh</code><button class="copy-btn" onclick="copyCmd(this)">📋 Copy</button></div>` + quiz('mac1','IP address vs MAC address?',['They are the same','IP = network-layer routing; MAC = link-layer delivery on local network','MAC is for internet; IP is for LAN','IP is hardware; MAC is software'],1)},

{ id:'ports', section:'Networking', title:'11. Ports', tags:['Beginner','3 min'],
  html:`<div class="def-box"><div class="label">Definition</div><p>A port number identifies an application endpoint for TCP or UDP traffic. IP addresses identify the host/interface; ports help deliver traffic to the correct service.</p></div>
  <div class="def-box"><div class="label">Example</div><p>A server can run a website on port <code>443</code>, SSH on port <code>22</code>, and MySQL on port <code>3306</code>. The IP address identifies the server, while the port helps deliver traffic to the correct service. This is like one building address with different room numbers.</p></div>
  <table><thead><tr><th>Port</th><th>Service / protocol</th><th>Common purpose</th></tr></thead><tbody>
  <tr><td>20/21</td><td>FTP</td><td>File transfer</td></tr>
  <tr><td>22</td><td>SSH</td><td>Secure remote login</td></tr>
  <tr><td>25</td><td>SMTP</td><td>Mail transfer</td></tr>
  <tr><td>53</td><td>DNS</td><td>Domain-name queries</td></tr>
  <tr><td>67/68</td><td>DHCP</td><td>IPv4 configuration</td></tr>
  <tr><td>80</td><td>HTTP</td><td>Web traffic</td></tr>
  <tr><td>110</td><td>POP3</td><td>Email retrieval</td></tr>
  <tr><td>123</td><td>NTP</td><td>Time synchronization</td></tr>
  <tr><td>143</td><td>IMAP</td><td>Email access</td></tr>
  <tr><td>443</td><td>HTTPS</td><td>Encrypted web traffic</td></tr>
  <tr><td>3306</td><td>MySQL</td><td>Database service</td></tr>
  <tr><td>3389</td><td>RDP</td><td>Remote Desktop</td></tr>
  <tr><td>5432</td><td>PostgreSQL</td><td>Database service</td></tr>
  <tr><td>6379</td><td>Redis</td><td>In-memory data store</td></tr>
  <tr><td>27017</td><td>MongoDB</td><td>Database service</td></tr></tbody></table>
  <p>Example endpoint: <code>192.168.1.10:443</code> for a TCP endpoint. Services can be configured to use different ports.</p>` + quiz('port1','Which port does HTTPS use by default?',['80','22','443','3306'],2)},

{ id:'tcp-udp', section:'Networking', title:'12. TCP vs UDP', tags:['Beginner','3 min'],
  html:`<div class="def-box"><div class="label">Example</div><p><strong>TCP:</strong> Commonly used when data must arrive reliably and in order, such as file downloads. <strong>UDP:</strong> Often used for real-time calls and gaming, where low delay can matter more than retransmitting every lost packet. The actual protocol depends on the application.</p></div>
  <table><thead><tr><th>TCP</th><th>UDP</th></tr></thead><tbody>
  <tr><td>Connection-oriented</td><td>Connectionless</td></tr>
  <tr><td>Reliable, ordered byte-stream delivery</td><td>No built-in delivery or ordering guarantee</td></tr>
  <tr><td>Uses acknowledgments and retransmissions</td><td>No built-in TCP-style acknowledgments/retransmissions</td></tr>
  <tr><td>Has flow and congestion control</td><td>No built-in TCP-style flow/congestion control</td></tr>
  <tr><td>Common for SSH, HTTPS over TCP, many databases</td><td>Common for DNS queries, real-time media, gaming; applications may add reliability</td></tr></tbody></table>
  <p>TCP commonly establishes a connection with a three-way handshake: <strong>SYN → SYN-ACK → ACK</strong>. HTTP/3 uses QUIC over UDP rather than TCP.</p>` + quiz('tcp1','Why might an application use UDP?',['For guaranteed delivery','Lower overhead and latency; avoids TCP retransmission/ordering behavior','Because UDP is more secure','UDP encrypts data automatically'],1)},

{ id:'http-https', section:'Networking', title:'13. HTTP vs HTTPS', tags:['Beginner','2 min'],
  html:`<div class="def-box"><div class="label">Definition</div><p><strong>HTTP:</strong> Application-layer protocol used by web clients and servers. Default port is commonly TCP 80.</p><p><strong>HTTPS:</strong> HTTP protected by TLS, providing encryption, integrity and server authentication. Default port is commonly TCP 443.</p></div>
  <div class="def-box"><div class="label">Example</div><p>When you use <code>http://example.com</code>, the connection is not protected by TLS. With <code>https://example.com</code>, TLS protects data in transit and helps the browser verify the server's identity. HTTPS is the safer choice for websites, especially when signing in or making payments.</p></div>
  <h2>HTTPS flow</h2><p>connect → establish TLS → validate server certificate → exchange protected HTTP requests and responses. HTTPS does not guarantee the website itself is trustworthy.</p>` + quiz('https1','Why is HTTPS better than HTTP?',['It is faster','Protects data in transit via TLS encryption, integrity, and authentication','It uses less bandwidth','It does not need DNS'],1)},

{ id:'ssh', section:'Networking', title:'14. SSH — Secure Shell', tags:['Beginner','3 min'],
  html:`<div class="def-box"><div class="label">Definition</div><p>SSH securely connects to and manages remote systems. It commonly uses TCP port 22.</p></div>
  <div class="def-box"><div class="label">Example</div><p>To manage a cloud server, an administrator can connect with SSH, for example: <code>ssh -i mykey.pem ubuntu@SERVER_IP</code>. The key can be used for authentication. SSH is also commonly used to access servers and work with Git repositories. Keep private keys secret.</p></div>
  <div class="cmd-block"><code>ssh username@192.168.1.100\nssh -i ~/.ssh/mykey.pem username@SERVER_IP\nssh-keygen -t ed25519\nchmod 600 ~/.ssh/mykey.pem</code><button class="copy-btn" onclick="copyCmd(this)">📋 Copy</button></div>
  <p>SSH public-key authentication uses a private key kept secret by the user and a public key configured on the server. Usernames and key configuration depend on the server image.</p>
  <p><strong>Security:</strong> Restrict SSH access to trusted sources. Never share private keys or commit them to GitHub.</p>` + quiz('ssh1','SSH vs HTTPS?',['Both are for web traffic','SSH for remote administration; HTTPS for secure web traffic','HTTPS is for admin, SSH for websites','They are identical'],1)},

{ id:'firewalls', section:'Networking', title:'15. Firewalls', tags:['Beginner','3 min'],
  html:`<div class="def-box"><div class="label">Definition</div><p>A firewall allows or denies traffic according to rules, which may consider addresses, ports, protocols, connection state or application data.</p></div>
  <div class="def-box"><div class="label">Example</div><p>A home router firewall can block unwanted incoming connections. In the cloud, a security rule might allow HTTPS on port <code>443</code>, allow SSH on port <code>22</code> only from a trusted IP, and keep database port <code>3306</code> private. These rules reduce unwanted access.</p></div>
  <p>Types include host-based firewalls, network firewalls, cloud firewall controls and Web Application Firewalls (WAFs).</p>
  <table><thead><tr><th>Port</th><th>Example rule</th><th>Reason</th></tr></thead><tbody>
  <tr><td>22</td><td>Allow trusted admin IPs only</td><td>SSH administration</td></tr>
  <tr><td>80</td><td>Allow if needed</td><td>HTTP</td></tr>
  <tr><td>443</td><td>Allow public access if website is public</td><td>HTTPS</td></tr>
  <tr><td>3306</td><td>Do not expose publicly</td><td>Restrict database access</td></tr></tbody></table>
  <div class="cmd-block"><code>sudo ufw status\nsudo ufw allow 443/tcp\nsudo ufw enable</code><button class="copy-btn" onclick="copyCmd(this)">📋 Copy</button></div>
  <p><strong>Caution:</strong> Before enabling a firewall remotely, ensure SSH is allowed or you may lock yourself out. AWS Security Groups are stateful; AWS network ACLs are stateless; Azure NSGs filter inbound and outbound traffic.</p>` + quiz('fw1','Firewall vs antivirus?',['Same thing','Firewall controls network traffic; antivirus detects/removes malware','Antivirus filters ports; firewall scans files','Firewall is only for Windows'],1)},

{ id:'nat', section:'Networking', title:'16. NAT — Network Address Translation', tags:['Beginner','2 min'],
  html:`<div class="def-box"><div class="label">Definition</div><p>NAT translates IP addresses and sometimes ports as traffic passes between networks.</p></div>
  <div class="def-box"><div class="label">Example</div><p>Several home devices can share one public IPv4 address through NAT/PAT on the router. A cloud NAT gateway can let private servers start outbound internet connections, such as downloading updates, without directly exposing those servers to unsolicited inbound connections through that NAT path.</p></div>
  <p>A home router often uses NAT/PAT so several private IPv4 devices can share a public IPv4 address. A cloud NAT gateway commonly allows private resources to initiate outbound IPv4 internet connections without permitting unsolicited inbound connections through that NAT path.</p>` + quiz('nat1','Router vs NAT?',['Same function','Router forwards traffic; NAT modifies address info in packets','NAT routes; router translates','Both are DNS features'],1)},

{ id:'vpn', section:'Networking', title:'17. VPN — Virtual Private Network', tags:['Beginner','2 min'],
  html:`<div class="def-box"><div class="label">Definition</div><p>A VPN creates a protected connection between devices or networks over another network, such as the internet.</p></div>
  <div class="def-box"><div class="label">Example</div><p>An employee can connect to an office VPN from a coffee shop. The protected connection can provide access to internal office resources. A site-to-site VPN can also connect an office network to a cloud network.</p></div>
  <p>Uses include remote employee access and connecting an office network to a cloud VPC/VNet. Examples include AWS Site-to-Site VPN, AWS Client VPN and Azure VPN Gateway.</p>` + quiz('vpn1','What is a VPN used for?',['To make internet faster','To provide a protected communication path over an underlying network','To replace DNS','To store files'],1)},

{ id:'osi', section:'Networking', title:'18. OSI Model', tags:['Beginner','3 min'],
  html:`<div class="def-box"><div class="label">Example</div><p>If a website does not open, troubleshoot step by step: check the cable or Wi-Fi, test IP connectivity, check whether port <code>443</code> is reachable, and inspect the HTTP response. In the OSI model, IP and routing are Layer 3, TCP/UDP are Layer 4, and HTTP is an application-layer protocol.</p></div>
  <table><thead><tr><th>Layer</th><th>Name</th><th>Examples / concepts</th></tr></thead><tbody>
  <tr><td>7</td><td>Application</td><td>HTTP, DNS, SMTP</td></tr>
  <tr><td>6</td><td>Presentation</td><td>Data representation, encryption concepts</td></tr>
  <tr><td>5</td><td>Session</td><td>Session-management concepts</td></tr>
  <tr><td>4</td><td>Transport</td><td>TCP, UDP</td></tr>
  <tr><td>3</td><td>Network</td><td>IP, routing</td></tr>
  <tr><td>2</td><td>Data Link</td><td>Ethernet, MAC addresses</td></tr>
  <tr><td>1</td><td>Physical</td><td>Cables, radio, electrical/optical signals</td></tr></tbody></table>
  <p>The OSI model is a learning model; real protocols do not always map perfectly to a single layer.</p>` + quiz('osi1','Which layer does a traditional IP router primarily operate at?',['Layer 1 — Physical','Layer 2 — Data Link','Layer 3 — Network','Layer 7 — Application'],2)},

{ id:'tcpip', section:'Networking', title:'19. TCP/IP Model', tags:['Beginner','2 min'],
  html:`<div class="def-box"><div class="label">Example</div><p>When you open <code>https://google.com</code>, the application uses HTTPS and DNS, the transport layer commonly uses TCP, IP routes packets across networks, and Wi-Fi or Ethernet carries data over the local link. Each layer has a different role.</p></div>
  <table><thead><tr><th>Layer</th><th>Examples</th></tr></thead><tbody>
  <tr><td>Application</td><td>HTTP, HTTPS, DNS, SSH, DHCP</td></tr>
  <tr><td>Transport</td><td>TCP, UDP</td></tr>
  <tr><td>Internet</td><td>IPv4, IPv6, ICMP</td></tr>
  <tr><td>Network Access / Link</td><td>Ethernet, Wi-Fi</td></tr></tbody></table>
  <p>OSI has seven conceptual layers; the common TCP/IP teaching model has four.</p>` + quiz('tcpip1','At which layer does TCP operate?',['Application','Transport','Internet','Link'],1)},

{ id:'troubleshooting', section:'Networking', title:'20. Network Troubleshooting', tags:['Beginner','3 min'],
  html:`<div class="def-box"><div class="label">Example</div><p>If a website does not open, try <code>ip addr</code> to check addresses, <code>ping 8.8.8.8</code> to test IP connectivity, <code>nslookup example.com</code> to test DNS, and <code>curl -I https://example.com</code> to inspect an HTTP response. A failed ping alone does not prove the website is down.</p></div>
  <div class="cmd-block"><code>ip addr\nip route\nping -c 4 8.8.8.8\nnslookup example.com\ncurl -I https://example.com\nnc -vz example.com 443</code><button class="copy-btn" onclick="copyCmd(this)">📋 Copy</button></div>
  <p>Use these to inspect addresses and routes, test IP connectivity, resolve DNS, inspect an HTTP response and test a TCP port. The <code>nc</code> command may need installation.</p>
  <ul><li>IP connectivity works but domain resolution fails: investigate DNS.</li><li>DNS works but port 443 fails: investigate routing, firewall, service and TLS.</li><li>Server is reachable but returns an HTTP error: inspect application and server logs.</li></ul>
  <p>A failed ping does not always mean a server is down; ICMP may be blocked.</p>` + quiz('ts1','How would you troubleshoot a website that will not open?',['Only restart the browser','Check DNS, IP connectivity, routes, firewall, port, TLS, and app logs','Reinstall OS','Change the URL'],1)},

{ id:'linux-intro', section:'Linux', title:'21. Introduction to Linux', tags:['Beginner','3 min'],
  html:`<div class="def-box"><div class="label">Definition</div><p>Linux is an open-source operating system kernel. Linux distributions combine it with utilities, libraries, package managers and applications.</p></div>
  <div class="def-box"><div class="label">Example</div><p>Linux is widely used on cloud servers. For example, an administrator can connect to an Ubuntu cloud VM using SSH, install Nginx, check logs and run Bash scripts. Linux is also used in containers and many other systems.</p></div>
  <p>Common distributions include Ubuntu, Debian, RHEL, Amazon Linux, Fedora, Rocky Linux and Kali Linux. Linux is widely used for cloud VMs, web servers, containers, automation and DevOps.</p>
  <p><strong>Terminal:</strong> A text-based interface. <strong>Shell:</strong> A program that interprets commands; Bash is a common shell.</p>
  <div class="cmd-block"><code>whoami\necho "Hello Cloud"</code><button class="copy-btn" onclick="copyCmd(this)">📋 Copy</button></div>` + quiz('li1','Why do cloud engineers learn Linux?',['It looks cool','To manage servers, logs, apps, automation, troubleshooting','Because it is the only OS','It is required by browsers'],1)},

{ id:'filesystem', section:'Linux', title:'22. Linux File System', tags:['Beginner','3 min'],
  html:`<div class="def-box"><div class="label">Example</div><p>If the Nginx configuration has a problem, check <code>/etc/nginx/nginx.conf</code>. If the app crashes, inspect its logs, such as <code>/var/log/nginx/error.log</code> or <code>journalctl -u app</code>. If disk space is low, use <code>du</code> to find large directories. A normal user's home is often under <code>/home</code>.</p></div>
  <table><thead><tr><th>Path</th><th>Purpose</th></tr></thead><tbody>
  <tr><td>/</td><td>Root of the filesystem</td></tr>
  <tr><td>/home</td><td>Ordinary users' home directories</td></tr>
  <tr><td>/root</td><td>Root user's home directory</td></tr>
  <tr><td>/etc</td><td>System and application configuration</td></tr>
  <tr><td>/var</td><td>Variable data, including many logs</td></tr>
  <tr><td>/var/log</td><td>Common location for logs</td></tr>
  <tr><td>/tmp</td><td>Temporary files</td></tr>
  <tr><td>/usr</td><td>Programs, libraries and shared resources</td></tr>
  <tr><td>/bin</td><td>Essential commands on systems using this layout</td></tr>
  <tr><td>/sbin</td><td>System administration commands</td></tr>
  <tr><td>/opt</td><td>Optional third-party software</td></tr>
  <tr><td>/dev</td><td>Device files</td></tr>
  <tr><td>/proc</td><td>Virtual filesystem with process/kernel information</td></tr>
  <tr><td>/mnt</td><td>Common temporary mount point</td></tr>
  <tr><td>/media</td><td>Common removable-media mount point</td></tr></tbody></table>
  <p>Some distributions merge /bin and /sbin into /usr/bin and /usr/sbin. Absolute path starts at /; a relative path starts at the current directory.</p>` + quiz('fs1','What is the difference between / and /root?',['Both mean home','/ is the filesystem root; /root is the root user\'s home','/root is for users','They are the same'],1)},

{ id:'commands', section:'Linux', title:'23. Essential Linux Commands', tags:['Beginner','5 min'],
  html:`<div class="def-box"><div class="label">Example</div><p>If a website is down, inspect Nginx logs with <code>tail -f error.log</code> and search for errors with <code>grep</code>. Back up a configuration before editing it, for example with <code>cp nginx.conf nginx.conf.bak</code>. Use <code>mkdir</code> to create folders and <code>find</code> to locate files.</p></div>
  <table><thead><tr><th>Command</th><th>Purpose</th></tr></thead><tbody>
  <tr><td>pwd</td><td>Print current directory</td></tr>
  <tr><td>ls</td><td>List files and directories</td></tr>
  <tr><td>ls -l</td><td>Show detailed file information</td></tr>
  <tr><td>ls -a</td><td>Include hidden files</td></tr>
  <tr><td>cd /etc</td><td>Change directory</td></tr>
  <tr><td>cd ..</td><td>Move to parent directory</td></tr>
  <tr><td>cd ~</td><td>Move to current user's home directory</td></tr>
  <tr><td>touch notes.txt</td><td>Create an empty file if absent</td></tr>
  <tr><td>mkdir cloud</td><td>Create a directory</td></tr>
  <tr><td>mkdir -p cloud/linux</td><td>Create missing parent directories</td></tr>
  <tr><td>cp a.txt b.txt</td><td>Copy a file</td></tr>
  <tr><td>mv a.txt old.txt</td><td>Move or rename a file</td></tr>
  <tr><td>rm file.txt</td><td>Remove a file</td></tr>
  <tr><td>rmdir empty-folder</td><td>Remove an empty directory</td></tr>
  <tr><td>cat notes.txt</td><td>Display file contents</td></tr>
  <tr><td>less notes.txt</td><td>View long files interactively</td></tr>
  <tr><td>head notes.txt</td><td>Show first lines</td></tr>
  <tr><td>tail notes.txt</td><td>Show last lines</td></tr>
  <tr><td>tail -f app.log</td><td>Follow new log entries</td></tr>
  <tr><td>grep "error" app.log</td><td>Search text</td></tr>
  <tr><td>grep -i "error" app.log</td><td>Search without case sensitivity</td></tr>
  <tr><td>find /home -name "*.txt"</td><td>Search for files</td></tr>
  <tr><td>whoami</td><td>Current username</td></tr>
  <tr><td>hostname</td><td>System hostname</td></tr>
  <tr><td>uname -a</td><td>Kernel/system information</td></tr>
  <tr><td>date</td><td>System date and time</td></tr>
  <tr><td>uptime</td><td>Uptime and load averages</td></tr>
  <tr><td>man ls</td><td>Open manual page</td></tr>
  <tr><td>ls --help</td><td>Show command help</td></tr></tbody></table>
  <p><strong>Warning:</strong> <code>rm</code> can permanently delete files. Double-check paths, especially when using recursive or force options.</p>` + quiz('cmd1','What is the difference between cat and less?',['Same thing','cat prints file; less allows interactive navigation','less prints; cat navigates','Only cat works on Linux'],1)},

{ id:'permissions', section:'Linux', title:'24. Linux File Permissions', tags:['Beginner','3 min'],
  html:`<div class="def-box"><div class="label">Definition</div><p>Permissions define who can read, write or execute files. Categories: u (owner/user), g (group), o (others). Permission letters: r (read), w (write), x (execute).</p></div>
  <div class="def-box"><div class="label">Example</div><p>Use <code>chmod 600 mykey.pem</code> to restrict access to a private SSH key. Use <code>chmod 755 deploy.sh</code> when a script needs to be executable by its owner and readable/executable by others. Use <code>chmod 644 notes.txt</code> for a file that the owner can edit and others can read.</p></div>
  <p>Example <code>-rwxr-xr--</code>: owner has rwx, group has r-x, others have r--.</p>
  <table><thead><tr><th>Permission</th><th>Number</th></tr></thead><tbody>
  <tr><td>Read (r)</td><td>4</td></tr>
  <tr><td>Write (w)</td><td>2</td></tr>
  <tr><td>Execute (x)</td><td>1</td></tr>
  <tr><td>rwx</td><td>7</td></tr>
  <tr><td>rw-</td><td>6</td></tr>
  <tr><td>r-x</td><td>5</td></tr></tbody></table>
  <div class="cmd-block"><code>ls -l\nchmod 755 script.sh\nchmod 644 notes.txt\nsudo chown username:groupname notes.txt</code><button class="copy-btn" onclick="copyCmd(this)">📋 Copy</button></div>
  <p>755 gives the owner rwx and group/others r-x. 644 gives the owner rw- and group/others r--. Avoid unnecessary write permissions.</p>` + quiz('perm1','What does chmod 755 mean?',['Owner rw, group rw, others rw','Owner rwx; group and others r-x','Only owner can do anything','All users have full access'],1)},

{ id:'users', section:'Linux', title:'25. Users, Groups and sudo', tags:['Beginner','3 min'],
  html:`<div class="def-box"><div class="label">Example</div><p>Services should normally run with only the permissions they need, rather than as the root user. For example, a web server can run under a dedicated account such as <code>www-data</code>. Use <code>sudo</code> for specific administrative commands when authorized.</p></div>
  <div class="cmd-block"><code>whoami\nid\ngroups\nsudo useradd -m clouduser\nsudo passwd clouduser\nsudo adduser clouduser\nsu - clouduser\nsudo apt update</code><button class="copy-btn" onclick="copyCmd(this)">📋 Copy</button></div>
  <p>On many systems use <code>useradd</code>; Ubuntu also commonly provides <code>adduser</code>. <code>sudo</code> lets authorized users run commands with elevated privileges. Root is the superuser.</p>` + quiz('usr1','Why avoid using root for everyday work?',['It is slower','Reduces risk of accidental system-wide changes','Root is not a real user','It disables network'],1)},

{ id:'processes', section:'Linux', title:'26. Linux Processes', tags:['Beginner','3 min'],
  html:`<div class="def-box"><div class="label">Definition</div><p>A process is a running instance of a program and normally has a process ID (PID).</p></div>
  <div class="def-box"><div class="label">Example</div><p>If a server is slow, use <code>top</code> to find processes using a lot of CPU or memory. Check the process ID (PID), investigate the cause, and stop or restart the process only when appropriate. Use <code>free -h</code> to check memory.</p></div>
  <div class="cmd-block"><code>ps aux\ntop\npgrep nginx\nkill PID\nkill -9 PID</code><button class="copy-btn" onclick="copyCmd(this)">📋 Copy</button></div>
  <p>Replace PID with the actual process ID. Use ordinary <code>kill</code> first where appropriate. SIGKILL (-9) forces termination and prevents normal cleanup.</p>` + quiz('proc1','Process vs service?',['Same thing','Process = running instance; service = ongoing system function managed by service manager','Service runs only at boot','Process is always a daemon'],1)},

{ id:'services', section:'Linux', title:'27. Services and systemctl', tags:['Beginner','2 min'],
  html:`<div class="def-box"><div class="label">Example</div><p>Use <code>systemctl start nginx</code> to start Nginx now, <code>systemctl enable nginx</code> to start it automatically at boot, and <code>systemctl status nginx</code> to check its status. After a configuration change, restart it and check its logs if needed.</p></div>
  <div class="cmd-block"><code>systemctl status ssh\nsudo systemctl start ssh\nsudo systemctl stop ssh\nsudo systemctl restart ssh\nsudo systemctl enable ssh</code><button class="copy-btn" onclick="copyCmd(this)">📋 Copy</button></div>
  <p>Service names vary by distribution: the OpenSSH server is often <code>ssh</code> on Ubuntu and <code>sshd</code> on some other systems.</p>` + quiz('svc1','How do you check a service?',['Use ls /etc','Use systemctl status SERVICE_NAME','Use ping service','Use cat /proc'],1)},

{ id:'packages', section:'Linux', title:'28. Package Management', tags:['Beginner','3 min'],
  html:`<div class="def-box"><div class="label">Definition</div><p>A package manager installs, updates and removes software and manages dependencies.</p></div>
  <div class="def-box"><div class="label">Example</div><p>On Ubuntu, use <code>sudo apt update</code> and <code>sudo apt install nginx</code> to install Nginx. On many RHEL-based systems, use <code>sudo dnf install nginx</code>. A package manager installs software and handles required dependencies.</p></div>
  <div class="cmd-block"><code>sudo apt update\nsudo apt upgrade\nsudo apt install nginx\nsudo apt remove nginx\nsudo dnf check-update\nsudo dnf install nginx\nsudo dnf remove nginx</code><button class="copy-btn" onclick="copyCmd(this)">📋 Copy</button></div>
  <p>APT is common on Ubuntu/Debian; DNF is used on many RHEL-family systems. Older distributions may use YUM.</p>` + quiz('pkg1','What is a package manager?',['A network protocol','A tool that installs/updates/removes software and manages dependencies','A firewall','A web browser'],1)},

{ id:'linux-net', section:'Linux', title:'29. Linux Networking Commands', tags:['Beginner','3 min'],
  html:`<div class="def-box"><div class="label">Example</div><p>If an app is unreachable, use <code>ss -tuln</code> to check listening ports, <code>ip addr</code> to check the server's IP addresses, and <code>ip route</code> to inspect routes. Use <code>curl</code> to test a web endpoint and <code>nc</code> to test a TCP port.</p></div>
  <div class="cmd-block"><code>ip addr\nip route\nip neigh\nss -tuln\ngetent hosts example.com\ncurl -I https://example.com\nnc -vz SERVER_IP 22</code><button class="copy-btn" onclick="copyCmd(this)">📋 Copy</button></div>
  <p><code>ip addr</code> shows interface addresses; <code>ip route</code> shows routes; <code>ip neigh</code> shows neighbor-cache entries; <code>ss -tuln</code> lists listening TCP/UDP sockets; <code>getent hosts</code> tests name resolution; <code>curl</code> checks an HTTP endpoint; <code>nc</code> tests a TCP connection. nc may need installation.</p>` + quiz('ln1','How do you check listening ports?',['Use ip addr','Use ss -tuln','Use df -h','Use cat /etc/hosts'],1)},

{ id:'logs', section:'Linux', title:'30. Linux Logs', tags:['Beginner','2 min'],
  html:`<div class="def-box"><div class="label">Example</div><p>If SSH login fails, check the authentication logs, such as <code>/var/log/auth.log</code> on many Ubuntu systems or <code>/var/log/secure</code> on some RHEL systems. For a service problem, use <code>journalctl -u nginx</code> to inspect its logs.</p></div>
  <p>Logs help diagnose service errors, security events and system behavior. Paths vary by distribution and logging setup.</p>
  <table><thead><tr><th>Common path / command</th><th>Purpose</th></tr></thead><tbody>
  <tr><td>/var/log/syslog</td><td>Common on Ubuntu/Debian</td></tr>
  <tr><td>/var/log/messages</td><td>Common on some RHEL-based systems</td></tr>
  <tr><td>/var/log/auth.log</td><td>Authentication logs on many Debian-based systems</td></tr>
  <tr><td>/var/log/secure</td><td>Authentication logs on many RHEL-based systems</td></tr>
  <tr><td>sudo journalctl -b</td><td>Logs from current boot</td></tr>
  <tr><td>sudo journalctl -u nginx</td><td>Logs for a service</td></tr></tbody></table>` + quiz('log1','How do you check system logs?',['cat /etc/passwd','sudo journalctl -b','ls /home','top'],1)},

{ id:'disk', section:'Linux', title:'31. Disk, Memory and CPU', tags:['Beginner','3 min'],
  html:`<div class="def-box"><div class="label">Example</div><p>If a website returns a server error and the disk is full, use <code>df -h</code> to check disk space and <code>du -sh</code> to find large directories. If memory usage is high, use <code>free -h</code> and <code>top</code> to investigate.</p></div>
  <div class="cmd-block"><code>df -h\ndu -sh /var/log\nfree -h\ntop\nlsblk</code><button class="copy-btn" onclick="copyCmd(this)">📋 Copy</button></div>
  <p><code>df -h</code> shows filesystem capacity; <code>du -sh</code> reports a directory's size; <code>free -h</code> shows memory/swap; <code>top</code> shows process and resource activity; <code>lsblk</code> lists block devices and partitions.</p>
  <ul><li>Disk full: inspect <code>df -h</code> and investigate large directories with <code>du</code>.</li><li>High memory: inspect <code>free -h</code> and <code>top</code>.</li><li>Slow app: check CPU, memory, disk, network and application logs.</li></ul>` + quiz('disk1','What does df -h do?',['Deletes files','Shows filesystem disk space in human-readable units','Downloads files','Shows DNS records'],1)},

{ id:'sshkeys', section:'Linux', title:'32. SSH Keys and Remote Access', tags:['Beginner','2 min'],
  html:`<div class="def-box"><div class="label">Example</div><p>Use <code>ssh-keygen -t ed25519</code> to create an SSH key pair. Add the public key to the server or service you want to access, and keep the private key secret. Then connect with SSH using the appropriate username and server address.</p></div>
  <div class="cmd-block"><code>ssh-keygen -t ed25519\nssh username@SERVER_IP\nssh -i ~/.ssh/mykey.pem username@SERVER_IP\nchmod 600 ~/.ssh/mykey.pem</code><button class="copy-btn" onclick="copyCmd(this)">📋 Copy</button></div>
  <p>Keep private keys secret, use appropriate permissions, restrict SSH network access and never commit keys to GitHub. The correct username depends on the server image.</p>` + quiz('sshk1','Why use SSH keys?',['They look cool','Secure way to authenticate to remote systems','They are faster than passwords always','They replace firewalls'],1)},

{ id:'bash', section:'Linux', title:'33. Bash Scripting', tags:['Beginner','4 min'],
  html:`<div class="def-box"><div class="label">Example</div><p>A Bash script can automate repeated tasks. For example, a backup script can archive configuration files, while a health-check script can test a website regularly and report failures. Scripts can also help automate deployments.</p></div>
  <p>Bash can run command sequences in scripts to automate repetitive tasks.</p>
  <div class="cmd-block"><code>#!/bin/bash\necho "Hello Cloud Engineer"\ndate\nwhoami</code><button class="copy-btn" onclick="copyCmd(this)">📋 Copy</button></div>
  <p>Save as hello.sh, then run:</p>
  <div class="cmd-block"><code>chmod +x hello.sh\n./hello.sh</code><button class="copy-btn" onclick="copyCmd(this)">📋 Copy</button></div>
  <h2>Variable example</h2><div class="cmd-block"><code>#!/bin/bash\nNAME="Rahul"\necho "Hello, $NAME"</code><button class="copy-btn" onclick="copyCmd(this)">📋 Copy</button></div>
  <h2>Conditional example</h2><div class="cmd-block"><code>#!/bin/bash\nif [ -f /etc/passwd ]; then\n  echo "File exists"\nelse\n  echo "File not found"\nfi</code><button class="copy-btn" onclick="copyCmd(this)">📋 Copy</button></div>
  <h2>Loop example</h2><div class="cmd-block"><code>#!/bin/bash\nfor NAME in Linux AWS Azure\ndo\n  echo "$NAME"\ndone</code><button class="copy-btn" onclick="copyCmd(this)">📋 Copy</button></div>` + quiz('bash1','Why learn Bash?',['For gaming','Automates repetitive sysadmin and cloud ops tasks','For graphic design','It is only for Windows'],1)},

{ id:'env', section:'Linux', title:'34. Environment Variables', tags:['Beginner','1 min'],
  html:`<div class="def-box"><div class="label">Definition</div><p>Environment variables are named values available to processes. Common examples include PATH, HOME and USER.</p></div>
  <div class="def-box"><div class="label">Example</div><p>An environment variable stores a named value that an application can read. For example, <code>DATABASE_URL</code> can tell an app where its database is. Keep passwords and API keys out of source code and repositories.</p></div>` + quiz('env1','Which of these is an environment variable?',['PATH','CTRL','FILE','IP'],0)},

{ id:'cloud-what', section:'Cloud Fundamentals', title:'35. What is Cloud Computing?', tags:['Beginner','3 min'],
  html:`<div class="def-box"><div class="label">Definition</div><p>Cloud computing provides on-demand access to resources such as servers, storage, networking, databases and software over a network, often with usage-based pricing.</p></div>
  <div class="def-box"><div class="label">Example</div><p>Cloud computing lets you rent computing resources such as servers, storage and databases over the internet. Instead of buying a physical server, you can create a cloud virtual machine, use it, and pay according to the service's pricing model.</p></div>
  <p>Instead of buying physical hardware, you can provision resources from a provider. Advantages include flexible capacity, managed services and automation. Risks include unexpected costs, misconfiguration, outages and vendor dependency.</p>` + quiz('cc1','What is cloud computing?',['Buying physical servers','On-demand access to computing resources over a network with usage-based pricing','A type of firewall','A programming language'],1)},

{ id:'iaas', section:'Cloud Fundamentals', title:'36. IaaS, PaaS, SaaS', tags:['Beginner','3 min'],
  html:`<div class="def-box"><div class="label">Example</div><p><strong>IaaS:</strong> With AWS EC2, you manage the virtual machine and much of its software. <strong>PaaS:</strong> With Azure App Service, you deploy your code while the provider manages more of the platform. <strong>SaaS:</strong> With Gmail, you simply use the finished application.</p></div>
  <table><thead><tr><th>Model</th><th>Meaning</th><th>Examples</th></tr></thead><tbody>
  <tr><td>IaaS</td><td>You manage VMs, OS, apps and much configuration; provider manages physical infrastructure</td><td>AWS EC2, Azure Virtual Machines</td></tr>
  <tr><td>PaaS</td><td>Provider manages more of the application platform/runtime</td><td>Azure App Service, AWS Elastic Beanstalk</td></tr>
  <tr><td>SaaS</td><td>Use a ready-to-use application without managing its underlying servers</td><td>Gmail, Microsoft 365</td></tr></tbody></table>
  <p><strong>Memory aid:</strong> IaaS = you manage more; PaaS = managed platform; SaaS = finished software. Responsibilities depend on the service.</p>` + quiz('iaas1','IaaS vs PaaS?',['Same thing','IaaS gives infrastructure (VMs); PaaS gives a managed platform for app deployment','PaaS is VMs; IaaS is apps','IaaS is only for databases'],1)},

{ id:'deployment', section:'Cloud Fundamentals', title:'37. Cloud Deployment Models', tags:['Beginner','2 min'],
  html:`<div class="def-box"><div class="label">Example</div><p><strong>Public cloud:</strong> A company hosts its website on a provider such as AWS. <strong>Private cloud:</strong> Infrastructure is dedicated to one organization. <strong>Hybrid cloud:</strong> Private systems work with public cloud services. <strong>Multi-cloud:</strong> A company uses more than one cloud provider.</p></div>
  <table><thead><tr><th>Model</th><th>Meaning</th></tr></thead><tbody>
  <tr><td>Public cloud</td><td>Provider delivers services to multiple customers with logical isolation</td></tr>
  <tr><td>Private cloud</td><td>Cloud infrastructure dedicated to one organization</td></tr>
  <tr><td>Hybrid cloud</td><td>Private infrastructure and public cloud work together</td></tr>
  <tr><td>Multi-cloud</td><td>An organization uses more than one cloud provider</td></tr></tbody></table>` + quiz('dep1','What is hybrid cloud?',['Only private cloud','Combines private infrastructure with public cloud resources working together','Only public cloud','A type of database'],1)},

{ id:'regions', section:'Cloud Fundamentals', title:'38. Regions and Availability Zones', tags:['Beginner','2 min'],
  html:`<div class="def-box"><div class="label">Example</div><p>A cloud region is a geographical area, and an Availability Zone is an isolated location within that region. Running app instances in multiple zones can help the app keep working if one zone has a problem. Choose a region that suits users, requirements and cost.</p></div>
  <p>A <strong>region</strong> is a geographical cloud area. An <strong>Availability Zone</strong> is an isolated infrastructure location within a region; its exact physical composition depends on the provider.</p>
  <p>Multiple zones can improve resilience, but application, storage and network dependencies must also be designed for resilience.</p>` + quiz('reg1','Region vs AZ?',['Same thing','Region = geographical area; AZ = isolated location within it','AZ is a DNS server','Region is only for AWS'],1)},

{ id:'scalability', section:'Cloud Fundamentals', title:'39. Scalability, Elasticity and Availability', tags:['Beginner','2 min'],
  html:`<div class="def-box"><div class="label">Example</div><p><strong>Vertical scaling:</strong> Increase one server's resources, such as RAM from 4 GB to 16 GB. <strong>Horizontal scaling:</strong> Add more servers. <strong>Elasticity:</strong> Automatically add or remove capacity as demand changes. <strong>High availability:</strong> Design the system to keep working during certain failures.</p></div>
  <table><thead><tr><th>Concept</th><th>Meaning</th></tr></thead><tbody>
  <tr><td>Vertical scaling</td><td>Increase resources such as CPU or memory on one server</td></tr>
  <tr><td>Horizontal scaling</td><td>Add more servers or instances</td></tr>
  <tr><td>Elasticity</td><td>Adjust capacity as demand changes</td></tr>
  <tr><td>High availability</td><td>Design to remain operational through certain failures</td></tr>
  <tr><td>Fault tolerance</td><td>Continue operating despite failures, often through redundancy</td></tr></tbody></table>` + quiz('scal1','Scalability vs elasticity?',['They are identical','Scalability handles more workload; elasticity adjusts dynamically as demand changes','Elasticity is only for storage','Scalability means backups'],1)},

{ id:'shared-resp', section:'Cloud Fundamentals', title:'40. Shared Responsibility Model', tags:['Beginner','2 min'],
  html:`<div class="def-box"><div class="label">Example</div><p>The cloud provider protects its underlying data centers and physical infrastructure. Customers still need to secure their own data, identities, permissions and applications. For a virtual machine, customers may also be responsible for operating-system updates.</p></div>
  <p>The cloud provider secures the underlying infrastructure, while customers remain responsible for security tasks assigned to them. The exact split depends on the service.</p>
  <ul><li>Provider commonly handles physical data centers, hardware and provider-managed infrastructure.</li><li>Customers may manage identities, data protection, network rules, application security and operating-system patching on self-managed VMs.</li></ul>` + quiz('sr1','Is cloud security only the provider\'s job?',['Yes, always','No, it\'s shared and depends on the service','Only for AWS','Only for databases'],1)},

{ id:'virtualization', section:'Cloud Fundamentals', title:'41. Virtualization', tags:['Beginner','2 min'],
  html:`<div class="def-box"><div class="label">Example</div><p>A virtual machine runs its own guest operating system. A container usually shares the host operating system's kernel and packages an application with its dependencies. Containers are often lighter, while VMs provide a separate guest OS environment.</p></div>
  <p>Virtualization divides physical computing resources into isolated virtual environments. A hypervisor manages virtual machines and allocates physical resources.</p>
  <p>A virtual machine normally runs its own guest OS. A container packages an application and dependencies while generally sharing the host OS kernel.</p>` + quiz('virt1','VM vs container?',['Same thing','VM runs a guest OS; container shares host kernel','Containers run guest OS; VMs share kernel','VMs are only for Windows'],1)},

{ id:'compute', section:'AWS & Azure', title:'42. Compute Services', tags:['Beginner','3 min'],
  html:`<div class="def-box"><div class="label">Example</div><p>In AWS, create an EC2 instance, choose an operating system image, configure its network and security rules, and launch it. Then connect securely and install the software you need. Azure offers a similar process through Virtual Machines.</p></div>
  <table><thead><tr><th>Concept</th><th>AWS</th><th>Azure</th></tr></thead><tbody>
  <tr><td>Virtual server</td><td>EC2</td><td>Virtual Machines</td></tr>
  <tr><td>Machine image</td><td>AMI</td><td>Image</td></tr>
  <tr><td>Virtual network</td><td>VPC</td><td>VNet</td></tr>
  <tr><td>Object storage</td><td>S3</td><td>Blob Storage</td></tr>
  <tr><td>Identity/access</td><td>IAM</td><td>Microsoft Entra ID + Azure RBAC</td></tr>
  <tr><td>Monitoring</td><td>CloudWatch</td><td>Azure Monitor</td></tr>
  <tr><td>Infrastructure as code</td><td>CloudFormation</td><td>ARM templates / Bicep</td></tr></tbody></table>
  <p><strong>General VM workflow:</strong> choose an OS image, select size, configure network/subnet and security, connect through an approved method, install the application, test it and clean up resources when done.</p>` + quiz('comp1','What is a virtual machine?',['A physical server','A software-based computer running OS and apps on virtualized hardware','A DNS record','A firewall'],1)},

{ id:'vpc', section:'AWS & Azure', title:'43. Cloud Networking: VPC and VNet', tags:['Beginner','4 min'],
  html:`<div class="def-box"><div class="label">Example</div><p>A common three-tier cloud app has a public load balancer, private application servers and a private database. The load balancer receives web traffic and sends it to the app servers. The database accepts connections only from the app servers.</p></div>
  <p>An AWS VPC or Azure VNet is a logically isolated virtual network where you configure address ranges, subnets and connectivity.</p>
  <ul><li><strong>CIDR range:</strong> the network's IP address range, such as 10.0.0.0/16.</li><li><strong>Subnet:</strong> a smaller address range, such as 10.0.1.0/24.</li><li><strong>Route table:</strong> determines where traffic should go.</li><li><strong>AWS internet gateway:</strong> VPC attachment used for internet connectivity when routes, addressing and security allow it.</li><li><strong>NAT gateway:</strong> commonly enables outbound IPv4 internet access for private resources.</li><li><strong>Security Group / NSG:</strong> applies network traffic rules.</li></ul>
  <p><strong>Common architecture:</strong> internet → public load balancer → private application servers → private database. The actual routes and access rules must be configured; names alone do not make a subnet public or private.</p>` + quiz('vpc1','What is a VPC?',['A DNS service','An isolated virtual network in AWS with configurable IPs, subnets, routes','A type of firewall only','A storage bucket'],1)},

{ id:'storage', section:'AWS & Azure', title:'44. Cloud Storage', tags:['Beginner','2 min'],
  html:`<div class="def-box"><div class="label">Example</div><p><strong>Object storage (S3):</strong> Stores items such as images and backups. <strong>Block storage (EBS):</strong> Provides a disk for a virtual machine. <strong>File storage (EFS):</strong> Lets multiple servers access shared files.</p></div>
  <table><thead><tr><th>Type</th><th>Meaning</th><th>Examples</th></tr></thead><tbody>
  <tr><td>Object</td><td>Objects accessed through an object-storage interface</td><td>Amazon S3, Azure Blob Storage</td></tr>
  <tr><td>Block</td><td>Virtual disk blocks used by operating systems</td><td>Amazon EBS, Azure Managed Disks</td></tr>
  <tr><td>File</td><td>Shared filesystem access</td><td>Amazon EFS, Azure Files</td></tr></tbody></table>` + quiz('stor1','Object vs block storage?',['Same thing','Object storage stores objects via API; block storage provides virtual disk blocks','Block storage is for web files','Object storage is only local'],1)},

{ id:'databases', section:'AWS & Azure', title:'45. Cloud Databases', tags:['Beginner','2 min'],
  html:`<div class="def-box"><div class="label">Example</div><p><strong>Relational database (RDS MySQL):</strong> Good for structured data and relationships, such as orders. <strong>NoSQL database (DynamoDB):</strong> Can suit high-scale use cases such as sessions or shopping carts. Configure access controls, encryption and backups for either type.</p></div>
  <table><thead><tr><th>Type</th><th>Meaning</th><th>Examples</th></tr></thead><tbody>
  <tr><td>Relational</td><td>Tables, rows, columns and relationships; often queried with SQL</td><td>Amazon RDS, Aurora, Azure SQL Database</td></tr>
  <tr><td>NoSQL</td><td>Other data models such as key-value and document</td><td>DynamoDB, Azure Cosmos DB</td></tr></tbody></table>
  <p><strong>Important concepts:</strong> backup, replication, high availability, encryption at rest/in transit and least privilege.</p>` + quiz('db1','SQL vs NoSQL?',['Same thing','Relational tables vs key-value/document models','NoSQL is always faster','SQL is only for cloud'],1)},

{ id:'iam', section:'AWS & Azure', title:'46. IAM and Cloud Security', tags:['Beginner','3 min'],
  html:`<div class="def-box"><div class="label">Example</div><p>If a developer only needs to read files from S3, grant only the required read permissions rather than full access. Use roles where appropriate, enable multi-factor authentication, and do not store cloud access keys in code.</p></div>
  <p><strong>IAM</strong> means Identity and Access Management. Authentication verifies identity; authorization decides which actions are allowed.</p>
  <ul><li><strong>Identity:</strong> a user, service or other principal.</li><li><strong>Role:</strong> a set of permissions that can be assumed or assigned.</li><li><strong>Policy:</strong> rules that allow or deny actions.</li><li><strong>Least privilege:</strong> grant only the permissions needed.</li><li><strong>MFA:</strong> multi-factor authentication.</li></ul>
  <p>AWS IAM manages AWS identities and permissions. Microsoft Entra ID provides identity services, while Azure RBAC manages access to Azure resources.</p>
  <p><strong>Best practices:</strong> enable MFA, avoid shared credentials, use roles/managed identities where appropriate, keep secrets out of source code, restrict public access and review permissions.</p>` + quiz('iam1','What is least privilege?',['Give everyone admin','Grant only permissions needed for the task','No permissions at all','Only for root user'],1)},

{ id:'loadbalancing', section:'AWS & Azure', title:'47. Load Balancing and Auto Scaling', tags:['Beginner','2 min'],
  html:`<div class="def-box"><div class="label">Example</div><p>During a large sale, a load balancer can distribute traffic across several app servers. If demand increases, auto scaling can add instances. Health checks can stop sending traffic to an unhealthy instance.</p></div>¨
  <p>A load balancer distributes incoming traffic across targets. Auto scaling adjusts the number of instances or other resources according to configured rules and demand.</p>
  <p>Examples: AWS Elastic Load Balancing, Azure Load Balancer and Azure Application Gateway. Health checks, scaling policies and capacity limits matter.</p>` + quiz('lb1','Why use a load balancer?',['To make DNS faster','To distribute traffic across targets, improve availability','To encrypt traffic','To store files'],1)},

{ id:'monitoring', section:'AWS & Azure', title:'48. Monitoring and Logging', tags:['Beginner','2 min'],
  html:`<div class="def-box"><div class="label">Example</div><p>Monitoring tools collect metrics, logs and alerts. For example, you can create an alert when CPU usage stays above 80% and send a notification. Logs can help you find errors before they cause a bigger outage.</p></div>
  <p>AWS CloudWatch and Azure Monitor provide monitoring capabilities such as metrics, logs, dashboards and alerts, depending on configuration.</p>
  <p>Useful signals include CPU, memory where collected, disk, network traffic, application latency, error rate and request count.</p>` + quiz('mon1','What is cloud monitoring?',['A firewall feature','Collects/analyzes metrics and logs to detect problems and understand performance','A type of storage','A DNS service'],1)},

{ id:'backup', section:'AWS & Azure', title:'49. Backup and Disaster Recovery', tags:['Beginner','2 min'],
  html:`<div class="def-box"><div class="label">Example</div><p>Create regular database backups and take a snapshot before a major change. Copy backups to another region when appropriate and test restores. <strong>RPO</strong> is the acceptable data-loss window; <strong>RTO</strong> is the target time to restore service.</p></div>
  <p>A <strong>backup</strong> is a recoverable copy of data. <strong>Disaster recovery</strong> is the process and architecture for restoring systems after a major disruption.</p>
  <p><strong>RPO:</strong> Recovery Point Objective — acceptable data-loss window. <strong>RTO:</strong> Recovery Time Objective — target time to restore service.</p>
  <p>Example: RPO 15 minutes and RTO 2 hours means the design targets no more than about 15 minutes of data loss and service restoration within two hours, subject to actual recovery conditions. Test restores regularly.</p>` + quiz('bkp1','RPO vs RTO?',['Same thing','RPO = data loss window; RTO = restore time','RTO = data loss; RPO = restore time','Neither is important'],1)},

{ id:'cost', section:'AWS & Azure', title:'50. Cloud Cost Management', tags:['Beginner','2 min'],
  html:`<div class="def-box"><div class="label">Example</div><p>To reduce cloud costs, stop development servers when they are not needed, remove unused resources and move older data to cheaper storage when appropriate. Set billing alerts and choose server sizes based on actual usage. Storage disks may still cost money after a VM is stopped.</p></div>
  <p>Stop unused development instances. Right-size compute resources. Remove unused storage and snapshots only after confirming they are not needed. Monitor data-transfer charges. Set budgets and billing alerts. Review resources and automate shutdowns for non-production environments.</p>
  <p><strong>Note:</strong> Stopping a VM may not stop all charges: disks, reserved IPs and other resources may still incur costs. Pricing and free-tier eligibility vary; check current provider details.</p>` + quiz('cost1','How to reduce cloud costs?',['Buy more servers','Right-size, remove unused, monitor billing, optimize storage/transfer','Ignore the bill','Use only public IPs'],1)},

{ id:'git', section:'Tools & Labs', title:'51. Git and GitHub', tags:['Beginner','4 min'],
  html:`<div class="def-box"><div class="label">Example</div><p>Use <code>git init</code> to start a repository, <code>git add</code> and <code>git commit</code> to save a version, and <code>git push</code> to upload changes to a remote repository such as GitHub. Use <code>git pull</code> to get updates and never commit secrets.</p></div>
  <p><strong>Git</strong> is a distributed version-control system. It tracks changes to files over time so you can recall specific versions later. <strong>GitHub</strong> is a cloud platform that hosts Git repositories and adds collaboration features (issues, pull requests, code review).</p>
  <p><strong>Why use version control?</strong> Track changes, revert mistakes, collaborate safely, maintain a history of who changed what and why.</p>
  <h2>Common commands</h2>
  <table><thead><tr><th>Command</th><th>Purpose</th></tr></thead><tbody>
  <tr><td>git --version</td><td>Show installed Git version</td></tr>
  <tr><td>git init</td><td>Create a new local repository in the current folder</td></tr>
  <tr><td>git status</td><td>Show current branch and uncommitted changes</td></tr>
  <tr><td>git add .</td><td>Stage all changes for the next commit</td></tr>
  <tr><td>git commit -m "message"</td><td>Save staged changes as a snapshot with a message</td></tr>
  <tr><td>git log --oneline</td><td>Show compact commit history</td></tr>
  <tr><td>git clone URL</td><td>Download a copy of a remote repository</td></tr>
  <tr><td>git push</td><td>Upload local commits to a remote (GitHub)</td></tr>
  <tr><td>git pull</td><td>Download and merge changes from remote</td></tr></tbody></table>
  <div class="cmd-block"><code>git --version\ngit init\ngit status\ngit add .\ngit commit -m "Initial commit"\ngit log --oneline\ngit clone REPOSITORY_URL\ngit push\ngit pull</code><button class="copy-btn" onclick="copyCmd(this)">📋 Copy</button></div>
  <p><strong>Use Git for:</strong> application code, infrastructure code, scripts, CI/CD configs.</p>
  <p><strong>Security:</strong> Never commit passwords, private keys or cloud access keys. Use <code>.gitignore</code>.</p>` + quiz('git1','Git vs GitHub?',['Same thing','Git is the tool; GitHub hosts repos and adds collaboration','GitHub is the tool; Git hosts repos','Both are programming languages'],1)},

{ id:'yaml', section:'Tools & Labs', title:'52. YAML and JSON', tags:['Beginner','2 min'],
  html:`<div class="def-box"><div class="label">Example</div><p>YAML is often used for Docker Compose and CI/CD workflow files. JSON is often used for API data and cloud policies. Both formats store structured information in a readable way.</p></div>
  <p>YAML and JSON are text formats for structured data and configuration.</p>
  <h2>JSON example</h2><div class="cmd-block"><code>{\n  "app": "cloud-demo",\n  "port": 8080,\n  "environment": "development"\n}</code><button class="copy-btn" onclick="copyCmd(this)">📋 Copy</button></div>
  <h2>YAML example</h2><div class="cmd-block"><code>app: cloud-demo\nport: 8080\nenvironment: development</code><button class="copy-btn" onclick="copyCmd(this)">📋 Copy</button></div>
  <p>YAML commonly uses indentation; JSON uses braces, brackets and quoted strings. They appear in APIs, policies, Docker Compose, Kubernetes and CI/CD workflows.</p>` + quiz('yaml1','Why is YAML useful?',['It is faster than JSON','Commonly used for app config, container deployments, automation workflows','It replaces databases','It is a programming language'],1)},

{ id:'python', section:'Tools & Labs', title:'53. Python Basics', tags:['Beginner','3 min'],
  html:`<div class="def-box"><div class="label">Example</div><p>Python can automate cloud tasks. For example, a script can report idle virtual machines, summarize logs or process new files in storage. Cloud providers offer libraries that let Python scripts work with their services.</p></div>
  <p>Python is used for automation, scripting, APIs and cloud tooling.</p>
  <div class="cmd-block"><code>name = "Cloud Engineer"\nprint(name)\n\nservices = ["EC2", "S3", "IAM"]\nfor service in services:\n    print(service)\n\ncpu_usage = 85\nif cpu_usage > 80:\n    print("Check CPU utilization")\nelse:\n    print("CPU utilization is within this threshold")\n\ndef greet(name):\n    return f"Hello, {name}"\n\nprint(greet("Rahul"))</code><button class="copy-btn" onclick="copyCmd(this)">📋 Copy</button></div>
  <p>Use cases include automating tasks, processing logs, calling cloud APIs and creating reports. Basic scripting is enough to begin learning cloud services; deeper skills help later.</p>` + quiz('py1','How is Python useful in cloud computing?',['For gaming','Automates tasks, processes data, interacts with cloud APIs','Only for websites','It cannot run on Linux'],1)},

{ id:'docker', section:'Tools & Labs', title:'54. Docker Basics', tags:['Beginner','3 min'],
  html:`<div class="def-box"><div class="label">Example</div><p>Docker packages an application and its dependencies into an image so it can run consistently in different environments. For example, <code>docker run -d -p 8080:80 nginx</code> starts Nginx in a container and maps host port 8080 to container port 80.</p></div>
  <p>Docker builds, distributes and runs containerized applications.</p>
  <ul><li><strong>Image:</strong> a template (read-only).</li><li><strong>Container:</strong> an instance created from an image.</li><li><strong>Dockerfile:</strong> describes how to build an image.</li><li><strong>Registry:</strong> stores images (e.g., Docker Hub).</li><li><strong>Volume:</strong> provides persistent storage outside the container.</li></ul>
  <div class="cmd-block"><code>docker --version\ndocker images\ndocker ps\ndocker ps -a\ndocker pull nginx\ndocker run -d -p 8080:80 nginx\ndocker logs CONTAINER_ID\ndocker stop CONTAINER_ID</code><button class="copy-btn" onclick="copyCmd(this)">📋 Copy</button></div>
  <p>The Nginx example maps host port 8080 to container port 80. Replace CONTAINER_ID with the actual container ID.</p>` + quiz('dk1','Image vs container?',['Same thing','Image = template; container = instance created from image','Container = template; image = instance','Both are virtual machines'],1)},

{ id:'cicd', section:'Tools & Labs', title:'55. CI/CD Basics', tags:['Beginner','2 min'],
  html:`<div class="def-box"><div class="label">Example</div><p>A CI/CD workflow can run tests when code is pushed, build a Docker image and deploy it to a cloud service. Automated tests can catch problems before deployment. Some pipelines deploy automatically, while others require approval.</p></div>
  <p><strong>Continuous Integration (CI):</strong> frequently integrate code changes and run automated builds/tests.</p>
  <p><strong>Continuous Delivery:</strong> prepares tested releases for deployment, often with approval.</p>
  <p><strong>Continuous Deployment:</strong> automatically deploys qualifying changes to production.</p>
  <p><strong>Typical pipeline:</strong> push code → build → test → package → deploy → monitor.</p>
  <p><strong>Tools:</strong> GitHub Actions, Jenkins, GitLab CI/CD, Azure Pipelines.</p>` + quiz('cicd1','Why use CI/CD?',['To slow down releases','Automates build/test/deploy, consistent releases, less manual work','To replace Git','Only for databases'],1)},

{ id:'terraform', section:'Tools & Labs', title:'56. Terraform Basics', tags:['Beginner','3 min'],
  html:`<div class="def-box"><div class="label">Example</div><p>With Terraform, describe cloud resources in a file such as <code>main.tf</code>. Run <code>terraform plan</code> to preview changes and <code>terraform apply</code> to apply them. Review changes before applying them, and use <code>terraform destroy</code> only when you intend to remove the managed resources.</p></div>
  <p>Terraform is an infrastructure-as-code tool. It defines and manages infrastructure through configuration files.</p>
  <div class="cmd-block"><code>terraform init\nterraform fmt\nterraform validate\nterraform plan\nterraform apply</code><button class="copy-btn" onclick="copyCmd(this)">📋 Copy</button></div>
  <ul><li><code>init</code> initializes the directory.</li><li><code>fmt</code> formats files.</li><li><code>validate</code> checks configuration.</li><li><code>plan</code> previews changes.</li><li><code>apply</code> makes changes after confirmation.</li></ul>
  <p><strong>Caution:</strong> Terraform can create billable resources and modify or delete infrastructure. Review plans, protect state files and avoid exposing secrets.</p>` + quiz('tf1','What is Infrastructure as Code?',['Writing code inside VMs','Defining and managing infrastructure using version-controlled config files','A programming language for servers','A type of database'],1)},

{ id:'lab1', section:'Tools & Labs', title:'57. Lab 1 — Practice Linux Commands', tags:['Lab','3 min'],
  html:`<div class="def-box"><div class="label">Example</div><p>In this lab, create a folder such as <code>~/cloud-lab</code>, add notes, copy and rename files, and practise file permissions. These are useful skills when working with scripts, configuration files and logs.</p></div>
  <p><strong>Objective:</strong> Practise navigation, file management and permissions.</p>
  <div class="cmd-block"><code>mkdir -p ~/cloud-lab\ncd ~/cloud-lab\ntouch notes.txt\necho "Learning Linux for Cloud Computing" > notes.txt\ncat notes.txt\ncp notes.txt backup.txt\nmv backup.txt linux-notes.txt\nls -l\nchmod 644 notes.txt</code><button class="copy-btn" onclick="copyCmd(this)">📋 Copy</button></div>
  <p><strong>Expected learning:</strong> Create directories, create/read files, copy/rename files and inspect permissions. Practice: What does pwd show? cp vs mv? How do you read a file? What does chmod 644 mean?</p>`},

{ id:'lab2', section:'Tools & Labs', title:'58. Lab 2 — Check Your Network', tags:['Lab','2 min'],
  html:`<div class="def-box"><div class="label">Example</div><p>This lab checks your machine's network settings. Use commands to view the IP address and gateway, test DNS, check internet connectivity and test HTTPS. These steps help you identify where a connection problem may be happening.</p></div>
  <div class="cmd-block"><code>ip addr\nip route\nip neigh\ngetent hosts example.com\nping -c 4 8.8.8.8\ncurl -I https://example.com</code><button class="copy-btn" onclick="copyCmd(this)">📋 Copy</button></div>
  <p><strong>Expected learning:</strong> inspect addresses and routes, view neighbor information, resolve a name, test IP connectivity and inspect an HTTP response. A failed ping does not always mean the server is down.</p>`},

{ id:'lab3', section:'Tools & Labs', title:'59. Lab 3 — Run a Web Server on Linux', tags:['Lab','3 min'],
  html:`<div class="def-box"><div class="label">Example</div><p>In a practice project, install Nginx on a cloud VM and host a simple website. Use a package manager to install it, <code>systemctl</code> to manage the service, <code>ss -tuln</code> to check ports, and <code>journalctl</code> to inspect logs.</p></div>
  <p><strong>Objective:</strong> Install Nginx on Ubuntu and verify it.</p>
  <div class="cmd-block"><code>sudo apt update\nsudo apt install nginx\nsudo systemctl status nginx\ncurl -I http://localhost\nsudo ss -tuln\nsudo journalctl -u nginx --no-pager -n 50</code><button class="copy-btn" onclick="copyCmd(this)">📋 Copy</button></div>
  <p><strong>Expected learning:</strong> package installation, service management, ports, HTTP and logs. Commands assume an Ubuntu system and sufficient permissions.</p>`},

{ id:'lab4', section:'Tools & Labs', title:'60. Lab 4 — Launch Your First Cloud VM', tags:['Lab','5 min'],
  html:`<div class="def-box"><div class="label">Example</div><p>Launch a small cloud VM, allow SSH only from your own IP, and allow web traffic if needed. Connect using SSH, install Nginx and open the VM's public IP in a browser. Stop or delete resources when finished to avoid unexpected charges.</p></div>
  <p>Create or select a cloud account and review current pricing. Select a Linux image and an appropriately sized VM/instance. Configure a virtual network, subnet and security rules. Connect using the supported access method. Install a web server and test the application. Stop or delete lab resources when finished.</p>
  <p>Allow only the access required. Restrict SSH to trusted sources where possible. Free-tier and trial eligibility vary; check pricing before creating resources.</p>`},

{ id:'lab5', section:'Tools & Labs', title:'61. Lab 5 — Design a Basic Cloud Architecture', tags:['Lab','5 min'],
  html:`<div class="def-box"><div class="label">Example</div><p>A small online store might use a public load balancer, private app servers, a private database, object storage for images, monitoring alerts and database backups. Keep the database private and allow only required connections between services.</p></div>
  <ul><li>One virtual network.</li><li>A public-facing entry point or load balancer.</li><li>Private application servers.</li><li>A private database.</li><li>Appropriate network security rules.</li><li>Monitoring, logging and a backup plan.</li></ul>
  <p><strong>Success criteria:</strong> intended users can reach the web endpoint; application servers can reach the database through permitted paths; the database is not directly exposed publicly; administrative access is restricted; logs and metrics help diagnose failures.</p>`},

{ id:'lab6', section:'Tools & Labs', title:'62. Lab 6 — Create a Bash Automation Script', tags:['Lab','2 min'],
  html:`<div class="def-box"><div class="label">Example</div><p>This script creates a daily disk-usage report by running <code>df -h</code>. You can schedule it with cron, for example at 9 AM each day, and save the output to a log file. You can later add email or chat alerts.</p></div>
  <div class="cmd-block"><code>#!/bin/bash\necho "Disk usage report"\ndate\ndf -h</code><button class="copy-btn" onclick="copyCmd(this)">📋 Copy</button></div>
  <p>Save as disk-check.sh, then run:</p>
  <div class="cmd-block"><code>chmod +x disk-check.sh\n./disk-check.sh\n./disk-check.sh > disk-report.txt</code><button class="copy-btn" onclick="copyCmd(this)">📋 Copy</button></div>
  <p>This introduces automation, command output and basic reporting.</p>`},

{ id:'interview-net', section:'Interview Prep', title:'63. Networking Interview Questions', tags:['Interview','4 min'],
  html:`<div class="def-box"><div class="label">Example</div><p>In an interview, you may be asked whether <code>172.16.5.10</code> is private or public; it is private. A typical <code>/24</code> IPv4 subnet has 254 traditionally usable host addresses. Opening a website commonly involves DNS lookup, a connection, and an HTTP request.</p></div>
  <p style="color:#a6adc8;margin-bottom:1rem">Answer all the questions below. Each correct answer contributes to completing this topic.</p>` +
    quiz('iqn1','What is an IP address?',['A physical cable','Identifies a network interface for routing packets','A DNS record','A firewall'],1) +
    quiz('iqn2','What is a private IP?',['Routable on internet','Used inside private network, not globally routable','Same as public IP','A MAC address'],1) +
    quiz('iqn3','What is CIDR?',['A firewall','Represent IP ranges using prefix length','A DNS record','An OS'],1) +
    quiz('iqn4','What is a default gateway?',['A DNS server','Next hop for destinations outside directly connected networks','A firewall','A public IP'],1) +
    quiz('iqn5','What is DNS?',['A firewall','Resolves names to records such as IPs','A router','A switch'],1) +
    quiz('iqn6','What is DHCP?',['Resolves names','Automatically assigns IP and network config','A firewall','A router'],1) +
    quiz('iqn7','TCP vs UDP?',['Identical','TCP reliable ordered; UDP no delivery guarantee','UDP reliable; TCP fast','Neither works on Linux'],1) +
    quiz('iqn8','What is a firewall?',['Antivirus','Allows/denies traffic based on rules','A router','A switch'],1) +
    quiz('iqn9','What is NAT?',['Translates IPs and ports between networks','A firewall','A DNS record','An OS'],0) +
    quiz('iqn10','What is a subnet?',['A firewall','Smaller logical network from a larger one','A DNS service','An OS feature'],1)},

{ id:'interview-linux', section:'Interview Prep', title:'64. Linux Interview Questions', tags:['Interview','3 min'],
  html:`<div class="def-box"><div class="label">Example</div><p>If a server is slow, check <code>top</code>, <code>free -h</code>, <code>df -h</code> and the logs. If a service will not start, check <code>systemctl status</code> and <code>journalctl</code>. If an SSH key permission error appears, check the key's permissions.</p></div>
  <p style="color:#a6adc8;margin-bottom:1rem">Answer all the questions below.</p>` +
    quiz('iql1','What is Linux?',['A programming language','An open-source OS kernel','A web browser','A database'],1) +
    quiz('iql2','What is Bash?',['A shell that interprets commands','A programming language','A database','An OS'],0) +
    quiz('iql3','How to check current directory?',['ls','pwd','cd','cat'],1) +
    quiz('iql4','How to check IP addresses?',['ip addr','ping','df -h','ls -l'],0) +
    quiz('iql5','How to check running processes?',['ps aux','top','ls','cd'],0) +
    quiz('iql6','How to check a service?',['ls /etc','systemctl status SERVICE_NAME','ping service','cat /proc'],1) +
    quiz('iql7','What does chmod do?',['Creates users','Changes file permissions','Installs packages','Starts services'],1) +
    quiz('iql8','What does sudo do?',['Deletes users','Runs commands with elevated privileges','Installs packages','Changes permissions'],1) +
    quiz('iql9','How to check disk usage?',['top','free -h','df -h','ps aux'],2) +
    quiz('iql10','How to check system logs?',['cat /etc/passwd','sudo journalctl -b','ls /home','top'],1)},

{ id:'interview-cloud', section:'Interview Prep', title:'65. Cloud Interview Questions', tags:['Interview','3 min'],
  html:`<div class="def-box"><div class="label">Example</div><p>In cloud interviews, know how public and private subnets differ, how security groups differ from network ACLs, and what RPO and RTO mean. Also learn IaaS, PaaS, SaaS and the principle of granting only the permissions a user needs.</p></div>
  <p style="color:#a6adc8;margin-bottom:1rem">Answer all the questions below.</p>` +
    quiz('iqc1','What is cloud computing?',['Buying servers','On-demand access to computing over a network','A type of DNS','A firewall'],1) +
    quiz('iqc2','What is IaaS?',['Finished software','Infrastructure-as-a-Service — VMs, networking, storage','A DNS service','A database only'],1) +
    quiz('iqc3','What is a VPC?',['A firewall','Isolated virtual network in AWS','A storage bucket','A DNS record'],1) +
    quiz('iqc4','What is an Availability Zone?',['A DNS server','Isolated location within a region','A storage bucket','A firewall'],1) +
    quiz('iqc5','What is IAM?',['Internet Access Manager','Identity and Access Management','IP Address Mapping','Instance Auto Machine'],1) +
    quiz('iqc6','What is object storage?',['Stores data as objects, e.g. Amazon S3','A type of database','A firewall','A DNS service'],0) +
    quiz('iqc7','What is a load balancer?',['Distributes traffic across targets','A firewall','A database','A DNS service'],0) +
    quiz('iqc8','What is auto scaling?',['Adjusts capacity per demand and rules','A firewall','A database','A DNS service'],0) +
    quiz('iqc9','What is monitoring?',['Collects metrics/logs to understand health','A firewall','A database','A DNS service'],0) +
    quiz('iqc10','What is Infrastructure as Code?',['Managing infra using code and config files','A cloud provider','A monitoring tool','A firewall'],0)},

{ id:'studyplan', section:'Interview Prep', title:'66. Suggested 8-Week Study Plan', tags:['Plan','2 min'],
  html:`<div class="def-box"><div class="label">Example</div><p>Spend the first two weeks learning networking, then practise Linux commands and Bash. Next, study cloud basics and practise with AWS or Azure. Finish by learning IAM, monitoring, Git, Docker and Terraform, and build a small project.</p></div>
  <table><thead><tr><th>Week</th><th>Focus</th><th>Topics</th></tr></thead><tbody>
  <tr><td>1</td><td>Networking basics</td><td>IP, IPv4, private/public IP, subnets, CIDR, gateway, router, DNS</td></tr>
  <tr><td>2</td><td>Protocols</td><td>Ports, TCP/UDP, HTTP/HTTPS, SSH, firewalls, NAT, VPN, OSI, troubleshooting</td></tr>
  <tr><td>3</td><td>Linux commands</td><td>Navigation, files, permissions, users, groups, sudo</td></tr>
  <tr><td>4</td><td>Linux administration</td><td>Processes, services, packages, logs, networking, Bash</td></tr>
  <tr><td>5</td><td>Cloud fundamentals</td><td>IaaS/PaaS/SaaS, regions, AZs, virtualization, security, pricing</td></tr>
  <tr><td>6</td><td>AWS or Azure</td><td>VMs, virtual networks, subnets, routes, security rules, storage</td></tr>
  <tr><td>7</td><td>Cloud operations</td><td>IAM, databases, load balancing, scaling, monitoring, backup, troubleshooting</td></tr>
  <tr><td>8</td><td>Tools and projects</td><td>Git, Docker basics, CI/CD, Terraform introduction, small deployment</td></tr></tbody></table>` + quiz('sp1','What should you start with in Week 1?',['Advanced AWS','Networking basics','Kubernetes','Machine Learning'],1)},

{ id:'checklist', section:'Interview Prep', title:'67. Final Learning Checklist', tags:['Checklist','2 min'],
  html:`<div class="def-box"><div class="label">Example</div><p>Use this checklist to check whether you can explain each topic in simple words and practise it. If a topic is unclear, review it. A small project using a virtual network, VM, web server, storage and monitoring helps connect the concepts.</p></div>
  <ul>
  <li>Explain private and public IP addresses.</li>
  <li>Calculate basic CIDR ranges.</li>
  <li>Explain routing, gateways and DNS.</li>
  <li>Understand ports, TCP, UDP and HTTPS.</li>
  <li>Explain SSH and firewall rules.</li>
  <li>Use essential Linux commands.</li>
  <li>Manage Linux files and permissions.</li>
  <li>Check services, processes and logs.</li>
  <li>Write a basic Bash script.</li>
  <li>Explain IaaS, PaaS and SaaS.</li>
  <li>Explain regions and Availability Zones.</li>
  <li>Create a basic cloud virtual machine.</li>
  <li>Configure a virtual network and subnet.</li>
  <li>Apply IAM and network security rules.</li>
  <li>Understand cloud storage and databases.</li>
  <li>Use monitoring and backup services.</li>
  <li>Use Git and GitHub.</li>
  <li>Understand Docker, CI/CD and Terraform basics.</li>
  <li>Complete one small cloud project.</li></ul>
  <p><strong>Recommended next step:</strong> Start with Networking and Linux. Practise each command, explain each concept in your own words, then launch and troubleshoot a Linux virtual machine. Do not try to memorize the entire document in one day.</p>` + quiz('cl1','What is the recommended first step?',['Start with Docker','Start with Networking and Linux','Start with Kubernetes','Start with ML'],1),}
,

// ============================================================
// NEW TOPICS: IT Fundamentals, Windows Server, Jenkins,
// Kubernetes, Grafana, + Terraform Expansion
// ============================================================

/* ============ IT FUNDAMENTALS (6 topics) ============ */

{ id:'it-hw', section:'IT Fundamentals', title:'68. Computer Hardware Components', tags:['Beginner','5 min'],
  html:`<div class="def-box"><div class="label">Definition</div><p>A computer is made of physical parts that work together. Each part has a specific job.</p></div>
  <div class="def-box"><div class="label">Example</div><p>Think of a computer like a kitchen. The <strong>CPU</strong> is the cook (does all the work). <strong>RAM</strong> is the counter space (short-term workspace). <strong>SSD/HDD</strong> is the fridge (long-term storage). <strong>Motherboard</strong> is the kitchen itself (connects everything).</p></div>
  <h2>The core parts</h2>
  <ul>
    <li><strong>CPU (Processor)</strong> — the brain. Performs calculations and runs programs.</li>
    <li><strong>RAM (Memory)</strong> — short-term workspace. More RAM = more apps open at once. Data is lost when power off.</li>
    <li><strong>HDD / SSD (Storage)</strong> — permanent storage for files and the OS. SSD is much faster than HDD.</li>
    <li><strong>Motherboard</strong> — the main circuit board. Connects CPU, RAM, storage and other parts.</li>
    <li><strong>Power Supply (PSU)</strong> — converts wall power into the voltage the PC needs.</li>
    <li><strong>GPU (Graphics Card)</strong> — renders images and video. Important for gaming, design and AI.</li>
    <li><strong>Network Card (NIC)</strong> — connects the computer to a network (wired or Wi-Fi).</li>
  </ul>
  <h2>RAM vs Storage — the key difference</h2>
  <table><thead><tr><th>RAM</th><th>Storage (SSD/HDD)</th></tr></thead><tbody>
    <tr><td>Temporary, fast</td><td>Permanent, slower</td></tr>
    <tr><td>Data lost on power off</td><td>Data stays saved</td></tr>
    <tr><td>Holds running programs</td><td>Holds files and OS</td></tr>
    <tr><td>Typically 8–32 GB</td><td>Typically 256 GB – 2 TB</td></tr>
  </tbody></table>` + quiz('ithw1','What is the difference between RAM and storage?',['RAM is permanent, storage is temporary','RAM is temporary workspace; storage keeps data permanently','Both are the same thing','RAM is only for games'],1)},

{ id:'it-os', section:'IT Fundamentals', title:'69. OS Installation (Windows 10/11)', tags:['Beginner','6 min'],
  html:`<div class="def-box"><div class="label">Definition</div><p>An Operating System (OS) is the software that manages hardware and lets you run applications. Windows 10/11 is the most common desktop OS in offices.</p></div>
  <div class="def-box"><div class="label">Example</div><p>When you buy a new laptop with no OS, you install Windows using a USB drive. After installation, you can log in, install apps, and connect to the internet.</p></div>
  <h2>Steps to install Windows 10/11</h2>
  <ol>
    <li><strong>Create bootable USB</strong> — download the Windows Media Creation Tool from Microsoft, plug in an 8GB+ USB and let it create the installer.</li>
    <li><strong>Boot from USB</strong> — restart the PC, press the boot menu key (F12, F2, Esc — varies by brand) and select the USB.</li>
    <li><strong>Follow setup</strong> — choose language, click "Install Now", accept the license, choose "Custom install".</li>
    <li><strong>Partition the disk</strong> — select the drive, delete old partitions (if any), then click Next.</li>
    <li><strong>Wait for install</strong> — the PC restarts a few times. Do not remove the USB until it asks.</li>
    <li><strong>Set up user</strong> — choose region, keyboard, connect to Wi-Fi, sign in with a Microsoft account (or create a local account).</li>
    <li><strong>Install drivers</strong> — after login, install chipset, graphics and network drivers from the manufacturer's website.</li>
    <li><strong>Run Windows Update</strong> — Settings → Update & Security → Check for updates.</li>
  </ol>
  <div class="def-box"><div class="label">Important Tip</div><p>Always <strong>back up your data</strong> before reinstalling the OS. Clean installation erases the drive.</p></div>` + quiz('itos1','Before reinstalling an OS, what should you always do first?',['Delete all files','Back up important data','Unplug the monitor','Format the BIOS'],1)},

{ id:'it-tools', section:'IT Fundamentals', title:'70. Troubleshooting Tools', tags:['Beginner','4 min'],
  html:`<div class="def-box"><div class="label">Definition</div><p>Troubleshooting tools help you find and fix problems on a computer. Windows ships with several built-in tools.</p></div>
  <div class="def-box"><div class="label">Example</div><p>If your PC is slow, open <strong>Task Manager</strong> to see which app is using too much CPU or RAM. If a device (like a printer) is not working, check <strong>Device Manager</strong> for driver errors.</p></div>
  <h2>Essential Windows tools</h2>
  <table><thead><tr><th>Tool</th><th>Purpose</th></tr></thead><tbody>
    <tr><td>Task Manager</td><td>See CPU, RAM, disk usage and running processes. End unresponsive apps.</td></tr>
    <tr><td>Device Manager</td><td>Check hardware, update drivers, see unknown devices.</td></tr>
    <tr><td>Event Viewer</td><td>Read system, application and security logs. Find errors and warnings.</td></tr>
    <tr><td>Disk Cleanup</td><td>Free up disk space by removing temporary files.</td></tr>
    <tr><td>Command Prompt / PowerShell</td><td>Run commands like <code>ipconfig</code>, <code>ping</code>, <code>sfc /scannow</code>.</td></tr>
  </tbody></table>
  <h2>Common commands</h2>
  <div class="cmd-block"><code>ipconfig /all      # show network details\nping google.com    # test connectivity\nsfc /scannow       # repair Windows system files\ntasklist           # list running processes</code><button class="copy-btn" onclick="copyCmd(this)">📋 Copy</button></div>` + quiz('ittools1','Which tool shows running processes and resource usage?',['Device Manager','Task Manager','Disk Cleanup','Notepad'],1)},

{ id:'it-disk', section:'IT Fundamentals', title:'71. Disk Management', tags:['Beginner','4 min'],
  html:`<div class="def-box"><div class="label">Definition</div><p>Disk Management is a Windows tool to create, resize, format and delete disk partitions. A partition is a logical division of a physical disk.</p></div>
  <div class="def-box"><div class="label">Example</div><p>You have a 500 GB disk with one partition. You want to split it into two: 250 GB for Windows (C:) and 250 GB for data (D:). Disk Management lets you shrink C: and create D: in the free space.</p></div>
  <h2>How to open</h2>
  <p>Right-click <strong>This PC</strong> → <strong>Manage</strong> → <strong>Disk Management</strong>. Or press <code>Win + X</code> → Disk Management.</p>
  <h2>Common operations</h2>
  <ul>
    <li><strong>Shrink volume</strong> — reduce partition size to create free space.</li>
    <li><strong>Extend volume</strong> — add adjacent free space to a partition.</li>
    <li><strong>Format</strong> — wipe and prepare a partition (NTFS, FAT32, exFAT).</li>
    <li><strong>Create simple volume</strong> — make a new partition in free space.</li>
    <li><strong>Delete volume</strong> — remove partition, data is lost.</li>
  </ul>
  <h2>File systems</h2>
  <table><thead><tr><th>FS</th><th>Best for</th></tr></thead><tbody>
    <tr><td>NTFS</td><td>Windows system and data drives (supports permissions, large files)</td></tr>
    <tr><td>FAT32</td><td>USB drives, small files (max 4 GB file)</td></tr>
    <tr><td>exFAT</td><td>USB drives, large files, works on Windows and Mac</td></tr>
  </tbody></table>` + quiz('itdisk1','What does "shrinking" a volume do?',['Deletes all files on the drive','Reduces partition size to free up unallocated space','Changes file system to Linux','Formats the drive'],1)},

{ id:'it-users', section:'IT Fundamentals', title:'72. User Accounts & Permissions', tags:['Beginner','5 min'],
  html:`<div class="def-box"><div class="label">Definition</div><p>A user account defines who can log in and what they can do. Permissions control access to files, folders and settings.</p></div>
  <div class="def-box"><div class="label">Example</div><p>In an office, the IT admin has an <strong>Administrator</strong> account (can install software). Regular employees have <strong>Standard User</strong> accounts (can only use apps). A <strong>Guest</strong> account is for temporary visitors with very limited access.</p></div>
  <h2>Account types (Windows)</h2>
  <table><thead><tr><th>Type</th><th>Can do</th></tr></thead><tbody>
    <tr><td>Administrator</td><td>Install software, change system settings, manage other users</td></tr>
    <tr><td>Standard User</td><td>Use apps, change own password; cannot install or modify system</td></tr>
    <tr><td>Guest</td><td>Temporary, minimal access — disabled by default on modern Windows</td></tr>
  </tbody></table>
  <h2>NTFS file permissions</h2>
  <ul>
    <li><strong>Full Control</strong> — read, write, delete, change permissions</li>
    <li><strong>Modify</strong> — read, write, delete</li>
    <li><strong>Read & Execute</strong> — read and run programs</li>
    <li><strong>Read</strong> — view files only</li>
    <li><strong>Write</strong> — add or change files</li>
  </ul>
  <p>To set permissions: right-click a file/folder → <strong>Properties</strong> → <strong>Security</strong> tab → Edit.</p>
  <div class="def-box"><div class="label">Key rule</div><p>Follow the <strong>Principle of Least Privilege</strong> — give users only the permissions they need to do their job, nothing more.</p></div>` + quiz('itusers1','What is the principle of least privilege?',['Give everyone administrator access','Give users only the permissions required for their tasks','Remove all permissions from everyone','Share one admin account among all users'],1)},

{ id:'it-remote', section:'IT Fundamentals', title:'73. Remote Support Tools', tags:['Beginner','4 min'],
  html:`<div class="def-box"><div class="label">Definition</div><p>Remote support tools let IT staff access and fix a user's computer from another location — no need to be physically present.</p></div>
  <div class="def-box"><div class="label">Example</div><p>A user in Mumbai has a problem. The IT engineer in Delhi connects via AnyDesk, sees the user's screen, and fixes it in minutes.</p></div>
  <h2>Common remote tools</h2>
  <table><thead><tr><th>Tool</th><th>Notes</th></tr></thead><tbody>
    <tr><td>Quick Assist</td><td>Built into Windows 10/11, free, easy to use</td></tr>
    <tr><td>AnyDesk</td><td>Fast, cross-platform, popular in offices</td></tr>
    <tr><td>TeamViewer</td><td>Widely used, free for personal use</td></tr>
    <tr><td>RDP (Remote Desktop)</td><td>Built into Windows Pro; needs a stable network</td></tr>
    <tr><td>Chrome Remote Desktop</td><td>Works through the browser</td></tr>
  </tbody></table>
  <h2>Best practices</h2>
  <ul>
    <li>Always get the user's <strong>explicit permission</strong> before connecting.</li>
    <li>Use a <strong>unique session code</strong> or password.</li>
    <li>Disconnect when done.</li>
    <li>Never leave the session unattended.</li>
  </ul>` + quiz('itremote1','What should you do before connecting remotely to a user\'s PC?',['Delete their files','Get their explicit permission','Restart their PC','Change their wallpaper'],1)},

/* ============ WINDOWS SERVER (6 topics) ============ */

{ id:'ws-install', section:'Windows Server', title:'74. Installing Windows Server', tags:['Beginner','5 min'],
  html:`<div class="def-box"><div class="label">Definition</div><p>Windows Server is the server edition of Windows. It powers file servers, domain controllers, web servers and more in corporate networks.</p></div>
  <div class="def-box"><div class="label">Example</div><p>A company installs Windows Server 2022 on a physical server. That server then becomes the Domain Controller for all employees.</p></div>
  <h2>Installation choices</h2>
  <table><thead><tr><th>Option</th><th>Meaning</th></tr></thead><tbody>
    <tr><td>Desktop Experience</td><td>Full GUI like Windows 10 — easier to learn</td></tr>
    <tr><td>Server Core</td><td>No GUI, only command line — lighter, more secure</td></tr>
  </tbody></table>
  <h2>Steps</h2>
  <ol>
    <li>Boot from ISO or USB.</li>
    <li>Choose language and edition (Standard or Datacenter).</li>
    <li>Choose <strong>Custom install</strong>, select the disk.</li>
    <li>Wait for installation — server restarts.</li>
    <li>Set the <strong>Administrator password</strong>.</li>
    <li>Log in, open Server Manager → install roles.</li>
  </ol>` + quiz('wsinst1','What is the difference between Desktop Experience and Server Core?',['Desktop Experience is for Linux','Desktop Experience has a full GUI; Server Core is command-line only','Both are identical','Server Core has the GUI'],1)},

{ id:'ws-ad', section:'Windows Server', title:'75. Active Directory Domain Controller', tags:['Beginner','6 min'],
  html:`<div class="def-box"><div class="label">Definition</div><p>Active Directory (AD) is a central database of users, computers, groups and policies. A Domain Controller (DC) is a server that runs AD and authenticates users.</p></div>
  <div class="def-box"><div class="label">Example</div><p>When an employee logs in with <code>company\\rahul</code>, the Domain Controller checks the password and grants access. All permissions, group memberships and policies come from AD.</p></div>
  <h2>Key concepts</h2>
  <ul>
    <li><strong>Domain</strong> — logical grouping, e.g. <code>company.local</code></li>
    <li><strong>Forest</strong> — collection of domains</li>
    <li><strong>OU (Organizational Unit)</strong> — folder for users, computers and groups</li>
    <li><strong>Group Policy</strong> — rules applied to OUs</li>
  </ul>
  <h2>Promoting a server to DC</h2>
  <ol>
    <li>Open <strong>Server Manager</strong> → <strong>Add roles and features</strong>.</li>
    <li>Select <strong>Active Directory Domain Services</strong> (AD DS).</li>
    <li>Click <strong>Promote this server to a domain controller</strong>.</li>
    <li>Choose <strong>Add a new forest</strong>, enter a domain name like <code>company.local</code>.</li>
    <li>Set DSRM password, review and install — server restarts.</li>
  </ol>` + quiz('wsad1','What does a Domain Controller do?',['Only stores files','Centralizes user accounts, authentication and policies via AD','Provides internet access','Hosts websites'],1)},

{ id:'ws-dnsdhcp', section:'Windows Server', title:'76. Setup DNS Server & DHCP Server', tags:['Beginner','5 min'],
  html:`<div class="def-box"><div class="label">Definition</div><p><strong>DNS Server</strong> — resolves names in your domain to IP addresses. <strong>DHCP Server</strong> — automatically assigns IP addresses and network settings to devices.</p></div>
  <div class="def-box"><div class="label">Example</div><p>A user joins the company network. DHCP gives them <code>10.0.0.55</code> and sets DNS to the Domain Controller. When they open <code>intranet.company.local</code>, DNS resolves it.</p></div>
  <h2>DNS setup (on Domain Controller)</h2>
  <ol>
    <li>Server Manager → Add roles → <strong>DNS Server</strong>.</li>
    <li>Open DNS Manager → expand the server → Forward Lookup Zones.</li>
    <li>Add records: A record, CNAME, MX as needed.</li>
    <li>Set forwarders (e.g. 8.8.8.8) for internet lookups.</li>
  </ol>
  <h2>DHCP setup</h2>
  <ol>
    <li>Server Manager → Add roles → <strong>DHCP Server</strong>.</li>
    <li>Create a <strong>Scope</strong> with IP range, e.g. <code>10.0.0.100 – 10.0.0.200</code>.</li>
    <li>Set <strong>Scope Options</strong>: router (gateway), DNS servers, domain name.</li>
    <li>Authorize the DHCP server in AD, then activate the scope.</li>
  </ol>` + quiz('wsdns1','What does a DHCP scope define?',['A firewall rule','The range of IP addresses a DHCP server can hand out','The DNS zone file','The Windows edition'],1)},

{ id:'ws-gpo', section:'Windows Server', title:'77. GPO (Group Policy Management)', tags:['Beginner','4 min'],
  html:`<div class="def-box"><div class="label">Definition</div><p>Group Policy Objects (GPOs) are sets of rules that apply to users and computers in AD. They let you enforce settings across the whole company from one place.</p></div>
  <div class="def-box"><div class="label">Example</div><p>You create a GPO that sets minimum password length to 12 characters and applies it to the "Employees" OU. Every user in that OU must follow it.</p></div>
  <h2>Common GPO uses</h2>
  <ul>
    <li>Password complexity and lockout rules</li>
    <li>Desktop wallpaper / screen saver</li>
    <li>Map network drives automatically</li>
    <li>Disable USB storage</li>
    <li>Deploy software</li>
    <li>Block Control Panel for standard users</li>
  </ul>
  <h2>Creating a GPO</h2>
  <ol>
    <li>Open <strong>Group Policy Management</strong>.</li>
    <li>Right-click the OU → <strong>Create a GPO in this domain, and link it here</strong>.</li>
    <li>Name it (e.g. "Password Policy").</li>
    <li>Right-click → <strong>Edit</strong> → configure settings.</li>
    <li>Users get the settings at next login or <code>gpupdate /force</code>.</li>
  </ol>` + quiz('wsgpo1','What is the main purpose of Group Policy?',['To install Windows','To centrally enforce settings on users and computers','To assign IP addresses','To host websites'],1)},

{ id:'ws-files', section:'Windows Server', title:'78. File & Folder Sharing', tags:['Beginner','4 min'],
  html:`<div class="def-box"><div class="label">Definition</div><p>File sharing lets users access folders on a server over the network. Windows has two permission layers: <strong>Share permissions</strong> and <strong>NTFS permissions</strong>.</p></div>
  <div class="def-box"><div class="label">Example</div><p>The HR team needs read-only access to <code>\\\\server\\hr-docs</code>. The IT admin shares the folder, gives HR group "Read" share permission, and sets NTFS "Read & Execute". Result: HR can open files but not modify them.</p></div>
  <h2>Share vs NTFS</h2>
  <table><thead><tr><th>Share Permissions</th><th>NTFS Permissions</th></tr></thead><tbody>
    <tr><td>Apply only over the network</td><td>Apply locally and over network</td></tr>
    <tr><td>Simpler (Read, Change, Full)</td><td>Granular (Read, Write, Modify, Full Control, etc.)</td></tr>
    <tr><td>Effective permission = most permissive</td><td>Effective permission = NTFS rules apply</td></tr>
  </tbody></table>
  <p><strong>Rule:</strong> When both apply, the <strong>most restrictive</strong> combined permission wins.</p>
  <h2>Map a network drive</h2>
  <div class="cmd-block"><code>net use Z: \\\\server\\hr-docs /persistent:yes</code><button class="copy-btn" onclick="copyCmd(this)">📋 Copy</button></div>` + quiz('wsfiles1','Which permissions apply both locally and over the network?',['Share permissions','NTFS permissions','Firewall rules','Group Policy'],1)},

{ id:'ws-printer', section:'Windows Server', title:'79. Printer Permissions', tags:['Beginner','3 min'],
  html:`<div class="def-box"><div class="label">Definition</div><p>Printer permissions control who can print, manage documents and manage the printer itself.</p></div>
  <div class="def-box"><div class="label">Example</div><p>The HR printer should only accept jobs from the HR group. The IT admin shares the printer on the server and sets permissions: HR can "Print", IT admins get "Manage printers".</p></div>
  <h2>Permission levels</h2>
  <ul>
    <li><strong>Print</strong> — send jobs to the printer.</li>
    <li><strong>Manage documents</strong> — pause, resume or cancel others' jobs.</li>
    <li><strong>Manage printers</strong> — change printer settings, share, delete.</li>
  </ul>
  <h2>Setting permissions</h2>
  <ol>
    <li>Install the printer on the server and share it.</li>
    <li>Printer Properties → <strong>Security</strong> tab.</li>
    <li>Add groups (e.g. HR, IT) and set the permissions.</li>
    <li>Users map the printer via GPO or manually: <code>\\\\server\\printer-name</code>.</li>
  </ol>` + quiz('wspr1','Which permission lets a user cancel other people\'s print jobs?',['Print','Manage documents','Read','Execute'],1)},

/* ============ JENKINS (4 topics) ============ */

{ id:'jenkins-what', section:'Jenkins', title:'80. What is Jenkins?', tags:['Beginner','4 min'],
  html:`<div class="def-box"><div class="label">Definition</div><p>Jenkins is an open-source automation server. It's the most popular tool for building CI/CD pipelines — automatically building, testing and deploying code.</p></div>
  <div class="def-box"><div class="label">Example</div><p>You push code to GitHub. Jenkins sees the push, runs the tests, builds a Docker image, and deploys it — all without you doing anything.</p></div>
  <h2>Why Jenkins?</h2>
  <ul>
    <li><strong>Free and open source</strong>.</li>
    <li><strong>1,800+ plugins</strong> — integrates with almost everything.</li>
    <li><strong>Highly customizable</strong> pipelines.</li>
    <li><strong>Huge community</strong> and documentation.</li>
  </ul>
  <h2>CI/CD at a glance</h2>
  <table><thead><tr><th>CI</th><th>CD</th></tr></thead><tbody>
    <tr><td>Continuous Integration</td><td>Continuous Delivery / Deployment</td></tr>
    <tr><td>Build + test on every push</td><td>Automatically release to staging / prod</td></tr>
    <tr><td>Catches bugs early</td><td>Fast, reliable releases</td></tr>
  </tbody></table>` + quiz('jnk1','What is Jenkins mainly used for?',['Hosting websites','Automating CI/CD — build, test, and deploy','Storing databases','Managing DNS'],1)},

{ id:'jenkins-freestyle', section:'Jenkins', title:'81. Create Freestyle Job', tags:['Beginner','5 min'],
  html:`<div class="def-box"><div class="label">Definition</div><p>A freestyle job is the simplest Jenkins job. You configure it through the UI: source code, build steps, triggers.</p></div>
  <h2>Create a freestyle job</h2>
  <ol>
    <li>Open Jenkins → <strong>New Item</strong>.</li>
    <li>Enter a name (e.g. <code>my-first-build</code>), choose <strong>Freestyle project</strong>.</li>
    <li>Under <strong>Source Code Management</strong>, choose Git and paste your repo URL.</li>
    <li>Under <strong>Build Triggers</strong>, choose "Poll SCM" or "GitHub hook trigger".</li>
    <li>Under <strong>Build Steps</strong>, click "Add build step" → "Execute shell":</li>
  </ol>
  <div class="cmd-block"><code>echo "Building project..."\nnpm install\nnpm test</code><button class="copy-btn" onclick="copyCmd(this)">📋 Copy</button></div>
  <ol start="6">
    <li>Click <strong>Save</strong>.</li>
    <li>Click <strong>Build Now</strong> to run it.</li>
    <li>Click the build number → <strong>Console Output</strong> to see logs.</li>
  </ol>` + quiz('jnkfs1','Where do you see the logs of a Jenkins build?',['In the dashboard','Console Output of the build','In Git','In the plugin manager'],1)},

{ id:'jenkins-git', section:'Jenkins', title:'82. Git Integration', tags:['Beginner','4 min'],
  html:`<div class="def-box"><div class="label">Definition</div><p>Jenkins integrates with Git to pull source code, build on changes, and report status back to GitHub.</p></div>
  <h2>Steps to integrate Git</h2>
  <ol>
    <li>Install the <strong>Git plugin</strong> (usually pre-installed).</li>
    <li>In the job: <strong>Source Code Management</strong> → Git.</li>
    <li>Paste your repo URL (HTTPS or SSH).</li>
    <li>Add credentials (username + token, or SSH key) for private repos.</li>
    <li>Set the branch (e.g. <code>*/main</code>).</li>
    <li>Save and run.</li>
  </ol>
  <h2>Credentials — do it safely</h2>
  <ul>
    <li>Jenkins → <strong>Manage Jenkins</strong> → <strong>Credentials</strong>.</li>
    <li>Add a <strong>Username with password</strong> or <strong>SSH Username with private key</strong>.</li>
    <li>In the job, select these credentials.</li>
    <li>Never paste secrets directly into the job config.</li>
  </ul>` + quiz('jnkgit1','How do you securely give Jenkins access to a private Git repo?',['Paste the password in the job description','Add credentials in Jenkins and select them in the job','Make the repo public','Email the password'],1)},

{ id:'jenkins-autobuild', section:'Jenkins', title:'83. Auto-Build on Push', tags:['Beginner','4 min'],
  html:`<div class="def-box"><div class="label">Definition</div><p>Auto-build means Jenkins runs a job automatically when code changes are pushed to Git — no manual clicks needed.</p></div>
  <h2>Two ways to trigger</h2>
  <h3 style="color:#d6dcf0;margin:14px 0 8px;font-size:1rem">1. Poll SCM (simple)</h3>
  <ul>
    <li>In the job → <strong>Build Triggers</strong> → check <strong>Poll SCM</strong>.</li>
    <li>Schedule: <code>H/5 * * * *</code> (every 5 minutes).</li>
    <li>Jenkins checks Git for changes; builds only when it sees new commits.</li>
  </ul>
  <h3 style="color:#d6dcf0;margin:14px 0 8px;font-size:1rem">2. GitHub Webhook (real-time, recommended)</h3>
  <ol>
    <li>In Jenkins job: check <strong>GitHub hook trigger for GITScm polling</strong>.</li>
    <li>In GitHub repo → Settings → Webhooks → Add webhook.</li>
    <li>Payload URL: <code>http://your-jenkins/github-webhook/</code></li>
    <li>Content type: <code>application/json</code>.</li>
    <li>Trigger: "Just the push event".</li>
  </ol>
  <div class="def-box"><div class="label">Why it matters</div><p>Auto-build is the heart of CI. Every push is verified immediately — bugs are found in minutes, not days.</p></div>` + quiz('jnkab1','What is the fastest way to trigger a Jenkins build when code is pushed?',['Poll SCM every hour','A GitHub webhook on push','Manual clicking','Sending an email'],1)},

/* ============ KUBERNETES (3 topics) ============ */

{ id:'k8s-what', section:'Kubernetes', title:'84. What is Kubernetes?', tags:['Beginner','4 min'],
  html:`<div class="def-box"><div class="label">Definition</div><p>Kubernetes (K8s) is a container orchestrator. It runs your containers, scales them, heals them, and manages networking across many machines.</p></div>
  <div class="def-box"><div class="label">Example</div><p>You have a web app container. You want 3 copies running for reliability. Kubernetes runs 3 pods, restarts any that crash, load-balances traffic, and can scale to 10 pods when traffic spikes.</p></div>
  <h2>Why Kubernetes?</h2>
  <ul>
    <li><strong>Self-healing</strong> — restarts failed containers.</li>
    <li><strong>Scaling</strong> — horizontal auto-scaling based on load.</li>
    <li><strong>Load balancing</strong> — distributes traffic.</li>
    <li><strong>Rolling updates</strong> — deploy new versions without downtime.</li>
    <li><strong>Declarative</strong> — describe what you want; K8s makes it happen.</li>
  </ul>
  <h2>Docker vs Kubernetes</h2>
  <table><thead><tr><th>Docker</th><th>Kubernetes</th></tr></thead><tbody>
    <tr><td>Runs containers on one host</td><td>Orchestrates containers across many hosts</td></tr>
    <tr><td>Single-node</td><td>Cluster</td></tr>
    <tr><td>You manage everything manually</td><td>K8s self-heals, scales, balances</td></tr>
  </tbody></table>` + quiz('k8s1','What is Kubernetes used for?',['Building images','Orchestrating containers — running, scaling, healing them across a cluster','Storing files','Monitoring only'],1)},

{ id:'k8s-pods', section:'Kubernetes', title:'85. Pods, Deployments, Services', tags:['Beginner','5 min'],
  html:`<div class="def-box"><div class="label">Pod</div><p>The smallest unit in Kubernetes. One or more containers that share network and storage. Usually one container per pod.</p></div>
  <div class="def-box"><div class="label">Deployment</div><p>Manages pods. You say "I want 3 replicas of my web app" — the deployment ensures 3 pods are running, replaces failed ones, and handles rolling updates.</p></div>
  <div class="def-box"><div class="label">Service</div><p>A stable network endpoint. Pods come and go (new IPs), but a service gives a fixed IP/DNS name that clients use.</p></div>
  <h2>Comparison</h2>
  <table><thead><tr><th>Object</th><th>Role</th></tr></thead><tbody>
    <tr><td>Pod</td><td>One running container (or a few tightly-coupled ones)</td></tr>
    <tr><td>Deployment</td><td>Manages pods — replicas, updates, restarts</td></tr>
    <tr><td>Service</td><td>Stable IP + load balancing to pods</td></tr>
    <tr><td>Ingress</td><td>HTTP(S) routing from outside to services</td></tr>
  </tbody></table>
  <h2>Sample Deployment YAML</h2>
  <div class="cmd-block"><code>apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: myapp\nspec:\n  replicas: 3\n  selector:\n    matchLabels:\n      app: myapp\n  template:\n    metadata:\n      labels:\n        app: myapp\n    spec:\n      containers:\n      - name: myapp\n        image: myapp:latest\n        ports:\n        - containerPort: 3000</code><button class="copy-btn" onclick="copyCmd(this)">📋 Copy</button></div>` + quiz('k8sp1','What is the difference between a Pod and a Deployment?',['They are the same','A Deployment manages Pods — replicas, updates, healing','A Pod manages Deployments','Deployments only run on AWS'],1)},

{ id:'k8s-deploy', section:'Kubernetes', title:'86. Deploy a Docker Container on K8s', tags:['Beginner','6 min'],
  html:`<div class="def-box"><div class="label">Definition</div><p>To run your Docker image on Kubernetes: push the image to a registry, write a deployment YAML, apply it, and expose it with a service.</p></div>
  <h2>Step-by-step</h2>
  <h3 style="color:#d6dcf0;margin:14px 0 8px;font-size:1rem">1. Build and push the image</h3>
  <div class="cmd-block"><code>docker build -t yourname/myapp:1.0 .\ndocker push yourname/myapp:1.0   # push to Docker Hub</code><button class="copy-btn" onclick="copyCmd(this)">📋 Copy</button></div>
  <h3 style="color:#d6dcf0;margin:14px 0 8px;font-size:1rem">2. Write deployment.yaml</h3>
  <div class="cmd-block"><code>apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: myapp\nspec:\n  replicas: 2\n  selector:\n    matchLabels:\n      app: myapp\n  template:\n    metadata:\n      labels:\n        app: myapp\n    spec:\n      containers:\n      - name: myapp\n        image: yourname/myapp:1.0\n        ports:\n        - containerPort: 3000</code><button class="copy-btn" onclick="copyCmd(this)">📋 Copy</button></div>
  <h3 style="color:#d6dcf0;margin:14px 0 8px;font-size:1rem">3. Write service.yaml</h3>
  <div class="cmd-block"><code>apiVersion: v1\nkind: Service\nmetadata:\n  name: myapp-service\nspec:\n  type: LoadBalancer\n  selector:\n    app: myapp\n  ports:\n  - port: 80\n    targetPort: 3000</code><button class="copy-btn" onclick="copyCmd(this)">📋 Copy</button></div>
  <h3 style="color:#d6dcf0;margin:14px 0 8px;font-size:1rem">4. Apply and verify</h3>
  <div class="cmd-block"><code>kubectl apply -f deployment.yaml\nkubectl apply -f service.yaml\nkubectl get pods\nkubectl get svc myapp-service</code><button class="copy-btn" onclick="copyCmd(this)">📋 Copy</button></div>` + quiz('k8sd1','Which command applies a Kubernetes YAML file?',['docker apply','kubectl apply -f file.yaml','kube start','k8s run'],1)},

/* ============ GRAFANA (4 topics) ============ */

{ id:'graf-what', section:'Grafana', title:'87. What is Monitoring?', tags:['Beginner','3 min'],
  html:`<div class="def-box"><div class="label">Definition</div><p>Monitoring is continuously watching your systems — CPU, memory, disk, network, application errors — so you can detect and fix issues before users notice.</p></div>
  <div class="def-box"><div class="label">Example</div><p>Your app's response time doubles on Monday morning. Monitoring alerts you at 8:01 AM, you find a slow database query, and fix it before users complain.</p></div>
  <h2>Why monitoring matters</h2>
  <ul>
    <li><strong>Catch problems early</strong> — before users are affected.</li>
    <li><strong>Understand performance</strong> — find bottlenecks.</li>
    <li><strong>Capacity planning</strong> — know when to scale.</li>
    <li><strong>Post-incident analysis</strong> — understand what happened.</li>
  </ul>
  <h2>Common metrics to watch</h2>
  <table><thead><tr><th>Metric</th><th>Why</th></tr></thead><tbody>
    <tr><td>CPU usage %</td><td>High = overloaded</td></tr>
    <tr><td>Memory usage</td><td>High = memory leak or undersized</td></tr>
    <tr><td>Disk I/O</td><td>Slow disk = slow app</td></tr>
    <tr><td>Network I/O</td><td>Bottlenecks, bandwidth</td></tr>
    <tr><td>Request rate</td><td>Traffic patterns</td></tr>
    <tr><td>Error rate</td><td>App health</td></tr>
    <tr><td>Latency</td><td>User experience</td></tr>
  </tbody></table>` + quiz('graf1','Why is monitoring important?',['To slow down servers','To detect problems early, understand performance, and plan capacity','To reduce code size','Only for compliance'],1)},

{ id:'graf-install', section:'Grafana', title:'88. Install Grafana', tags:['Beginner','4 min'],
  html:`<div class="def-box"><div class="label">Definition</div><p>Grafana is an open-source visualization tool. It connects to data sources (Prometheus, CloudWatch, etc.) and shows charts, dashboards, and alerts.</p></div>
  <h2>Install with Docker (fastest)</h2>
  <div class="cmd-block"><code>docker run -d -p 3000:3000 --name=grafana grafana/grafana-oss</code><button class="copy-btn" onclick="copyCmd(this)">📋 Copy</button></div>
  <p>Open <code>http://localhost:3000</code>. Default login: <strong>admin / admin</strong>. Grafana will prompt you to change the password.</p>
  <h2>Install on Ubuntu (package)</h2>
  <div class="cmd-block"><code>sudo apt-get install -y adduser libfontconfig1 musl\nwget https://dl.grafana.com/oss/release/grafana_10.0.0_amd64.deb\nsudo dpkg -i grafana_10.0.0_amd64.deb\nsudo systemctl start grafana-server\nsudo systemctl enable grafana-server</code><button class="copy-btn" onclick="copyCmd(this)">📋 Copy</button></div>
  <div class="def-box"><div class="label">Note</div><p>Default port is 3000. Default admin login is admin/admin — <strong>change it immediately</strong>.</p></div>` + quiz('grafi1','What is Grafana?',['A database','A visualization and dashboarding tool for monitoring data','A web server','A code editor'],1)},

{ id:'graf-prom', section:'Grafana', title:'89. Connect to Prometheus', tags:['Beginner','4 min'],
  html:`<div class="def-box"><div class="label">Definition</div><p>Prometheus is a time-series database that collects metrics. Grafana connects to it as a data source and visualizes the data.</p></div>
  <h2>Run Prometheus (Docker)</h2>
  <div class="cmd-block"><code>docker run -d -p 9090:9090 --name=prometheus prom/prometheus</code><button class="copy-btn" onclick="copyCmd(this)">📋 Copy</button></div>
  <p>Open <code>http://localhost:9090</code> to verify Prometheus is running.</p>
  <h2>Add Prometheus to Grafana</h2>
  <ol>
    <li>Grafana → <strong>Connections</strong> → <strong>Data sources</strong> → <strong>Add data source</strong>.</li>
    <li>Select <strong>Prometheus</strong>.</li>
    <li>URL: <code>http://prometheus:9090</code> (or <code>http://localhost:9090</code> if on same host).</li>
    <li>Scroll to bottom, click <strong>Save & test</strong>.</li>
    <li>Green message = connected.</li>
  </ol>
  <div class="def-box"><div class="label">PromQL — quick example</div><p>Query for CPU usage:</p></div>
  <div class="cmd-block"><code>100 - (avg by(instance) (rate(node_cpu_seconds_total{mode="idle"}[5m])) * 100)</code><button class="copy-btn" onclick="copyCmd(this)">📋 Copy</button></div>` + quiz('grafp1','What is Prometheus used for?',['Hosting apps','Collecting and storing time-series metrics','Managing DNS','Building containers'],1)},

{ id:'graf-dashboard', section:'Grafana', title:'90. Create Dashboard', tags:['Beginner','4 min'],
  html:`<div class="def-box"><div class="label">Definition</div><p>A Grafana dashboard is a collection of panels (charts, gauges, tables) that visualize your metrics in one place.</p></div>
  <h2>Build your first dashboard</h2>
  <ol>
    <li>Grafana → <strong>+</strong> → <strong>New dashboard</strong> → <strong>Add visualization</strong>.</li>
    <li>Select your Prometheus data source.</li>
    <li>Enter a PromQL query (e.g. CPU usage).</li>
    <li>Choose visualization (Time series, Gauge, Stat, Bar chart).</li>
    <li>Set title, units, thresholds.</li>
    <li>Click <strong>Apply</strong>.</li>
    <li>Repeat for more panels — CPU, memory, disk, network.</li>
    <li>Click <strong>Save</strong> with a name.</li>
  </ol>
  <h2>Recommended panels</h2>
  <table><thead><tr><th>Panel</th><th>Metric</th></tr></thead><tbody>
    <tr><td>CPU Usage</td><td><code>node_cpu_seconds_total</code></td></tr>
    <tr><td>Memory Usage</td><td><code>node_memory_MemAvailable_bytes</code></td></tr>
    <tr><td>Disk Usage</td><td><code>node_filesystem_avail_bytes</code></td></tr>
    <tr><td>Network Traffic</td><td><code>node_network_receive_bytes_total</code></td></tr>
  </tbody></table>` + quiz('grafd1','What is a Grafana dashboard?',['A server','A collection of panels visualizing metrics from data sources','A database','A Docker image'],1)},

/* ============ TERRAFORM EXPANSION (2 extra topics) ============ */

{ id:'tf-iac', section:'Tools & Labs', title:'91. What is Infrastructure as Code?', tags:['Beginner','4 min'],
  html:`<div class="def-box"><div class="label">Definition</div><p>Infrastructure as Code (IaC) means defining servers, networks and other infrastructure in code files instead of clicking through a console. The code can be versioned, reviewed and reused.</p></div>
  <div class="def-box"><div class="label">Example</div><p>Instead of manually creating 10 EC2 instances in the AWS console, you write a Terraform file that creates all 10 in one run — the same way, every time.</p></div>
  <h2>Why IaC?</h2>
  <ul>
    <li><strong>Repeatable</strong> — same result every run.</li>
    <li><strong>Version-controlled</strong> — track changes in Git.</li>
    <li><strong>Reviewable</strong> — teammates review changes before applying.</li>
    <li><strong>Fast</strong> — create/delete complex environments in minutes.</li>
    <li><strong>Documented</strong> — the code is the documentation.</li>
  </ul>
  <h2>Popular IaC tools</h2>
  <table><thead><tr><th>Tool</th><th>Notes</th></tr></thead><tbody>
    <tr><td>Terraform</td><td>Multi-cloud, declarative, huge community</td></tr>
    <tr><td>AWS CloudFormation</td><td>AWS-only, native to AWS</td></tr>
    <tr><td>Pulumi</td><td>Uses real programming languages</td></tr>
    <tr><td>Ansible</td><td>Config management, mostly procedural</td></tr>
  </tbody></table>` + quiz('tfiac1','What is Infrastructure as Code?',['Writing app code on a server','Defining infrastructure in code files that can be versioned and reused','A type of database','Manual clicking in the console'],1)},

{ id:'tf-ec2', section:'Tools & Labs', title:'92. Create EC2 using Terraform', tags:['Beginner','6 min'],
  html:`<div class="def-box"><div class="label">Definition</div><p>You can define an AWS EC2 instance entirely in Terraform. One file, one command, a real server.</p></div>
  <h2>Project structure</h2>
  <div class="cmd-block"><code>my-terraform/\n├── main.tf       # the instance config\n└── (after init)\n    ├── .terraform/\n    ├── terraform.tfstate</code><button class="copy-btn" onclick="copyCmd(this)">📋 Copy</button></div>
  <h2>main.tf</h2>
  <div class="cmd-block"><code>provider "aws" {\n  region = "us-east-1"\n}\n\nresource "aws_instance" "web" {\n  ami           = "ami-0c02fb55956c7d316"   # Ubuntu 22.04 in us-east-1\n  instance_type = "t2.micro"\n\n  tags = {\n    Name = "terraform-web"\n  }\n}</code><button class="copy-btn" onclick="copyCmd(this)">📋 Copy</button></div>
  <h2>Run it</h2>
  <div class="cmd-block"><code>terraform init\nterraform plan\nterraform apply      # type "yes" to confirm\n# ... EC2 is created!\nterraform destroy    # clean up when done</code><button class="copy-btn" onclick="copyCmd(this)">📋 Copy</button></div>
  <div class="def-box"><div class="label">Cost warning</div><p>This creates a real billable AWS resource. Use <code>terraform destroy</code> when you're done to avoid charges.</p></div>` + quiz('tfec21','What does the AWS provider block do in Terraform?',['Creates a VPC','Tells Terraform which cloud and region to use','Installs AWS CLI','Backs up state'],1)}

,

/* ============ INTERVIEW Q&A EXPANSION (6 new topics) ============ */

{ id:'interview-it', section:'Interview Prep', title:'93. IT Fundamentals Interview Questions', tags:['Interview','3 min'],
  html:`<div class="def-box"><div class="label">Example</div><p>In an IT support interview, you may be asked to explain RAM vs storage, what a driver is, or how to troubleshoot a slow PC. Answer clearly with real examples.</p></div>
  <p style="color:#a6adc8;margin-bottom:1rem">Answer all the questions below.</p>` +
    quiz('iqi1','What is the difference between RAM and storage?',['They are the same','RAM is temporary workspace; storage is permanent','RAM is faster than CPU','Storage is only for games'],1) +
    quiz('iqi2','What does an operating system do?',['Only plays videos','Manages hardware and lets you run applications','Only connects to the internet','Only stores files'],1) +
    quiz('iqi3','What is a driver?',['A person who drives','Software that lets the OS communicate with hardware','A type of cable','A network protocol'],1) +
    quiz('iqi4','What does Safe Mode do in Windows?',['Speeds up the PC','Starts Windows with minimal drivers for troubleshooting','Deletes all files','Installs updates'],1) +
    quiz('iqi5','What is the purpose of Disk Management?',['To play media','To create, resize and format disk partitions','To browse the web','To edit photos'],1) +
    quiz('iqi6','What is the principle of least privilege?',['Give everyone admin','Give only the permissions needed for the task','Remove all permissions','Share one admin account'],1) +
    quiz('iqi7','What is the difference between Administrator and Standard User?',['Same permissions','Administrator can install software and change system settings; Standard User cannot','Standard User is more powerful','Both are guest accounts'],1) +
    quiz('iqi8','What is a remote support tool?',['A tool to play games','A tool that lets IT staff access a PC remotely to fix issues','A type of antivirus','A monitor'],1) +
    quiz('iqi9','What should you do before reinstalling an OS?',['Nothing','Back up important data','Delete all files','Unplug the monitor'],1) +
    quiz('iqi10','What does Task Manager show?',['Only files','CPU, RAM, disk and process usage','Only network speed','Only installed apps'],1)},

{ id:'interview-ws', section:'Interview Prep', title:'94. Windows Server Interview Questions', tags:['Interview','3 min'],
  html:`<div class="def-box"><div class="label">Example</div><p>In a sysadmin interview, expect questions on Active Directory, DNS/DHCP, Group Policy and file permissions. Explain concepts clearly and mention real-world examples.</p></div>
  <p style="color:#a6adc8;margin-bottom:1rem">Answer all the questions below.</p>` +
    quiz('iqw1','What is Active Directory?',['A file browser','A central database of users, computers, groups and policies','A web server','A firewall'],1) +
    quiz('iqw2','What is a Domain Controller?',['A server that runs AD and authenticates users','A web browser','A type of switch','A storage device'],0) +
    quiz('iqw3','What is the purpose of DNS in Windows Server?',['Assign IP addresses automatically','Resolve names to IP addresses in the domain','Encrypt traffic','Filter spam'],1) +
    quiz('iqw4','What does a DHCP scope do?',['Defines a firewall rule','Defines the range of IPs a DHCP server hands out','Defines a DNS zone','Defines a backup schedule'],1) +
    quiz('iqw5','What is Group Policy used for?',['To install Windows','To centrally enforce settings on users and computers','To assign IP addresses','To host websites'],1) +
    quiz('iqw6','What is the difference between Share and NTFS permissions?',['They are the same','Share permissions apply only over the network; NTFS applies locally and over the network','NTFS applies only locally','Share permissions are more granular'],1) +
    quiz('iqw7','What is the principle of least privilege?',['Give everyone admin','Give users only the permissions needed for their tasks','Remove all permissions','Share one admin account'],1) +
    quiz('iqw8','What is an Organizational Unit (OU)?',['A physical server','A container inside AD for organizing users, computers and groups','A network cable','A type of firewall'],1) +
    quiz('iqw9','Which permission lets a user cancel other people\'s print jobs?',['Print','Manage documents','Read','Execute'],1) +
    quiz('iqw10','What does Server Core mean?',['A server with full GUI','A server without GUI, managed via command line','A web server','A backup server'],1)},

{ id:'interview-jenkins', section:'Interview Prep', title:'95. Jenkins Interview Questions', tags:['Interview','3 min'],
  html:`<div class="def-box"><div class="label">Example</div><p>In a DevOps interview, be ready to explain CI/CD, freestyle jobs, pipelines and webhooks. Also know how Jenkins integrates with Git.</p></div>
  <p style="color:#a6adc8;margin-bottom:1rem">Answer all the questions below.</p>` +
    quiz('iqj1','What is Jenkins used for?',['Hosting websites','Automating CI/CD — build, test, and deploy','Storing databases','Managing DNS'],1) +
    quiz('iqj2','What is CI?',['Continuous Integration — frequently integrate and test code changes','A type of database','A programming language','A firewall'],0) +
    quiz('iqj3','What is a freestyle job in Jenkins?',['A pipeline script','The simplest Jenkins job configured through the UI','A type of Git branch','A Jenkins plugin'],1) +
    quiz('iqj4','How do you securely give Jenkins access to a private Git repo?',['Paste the password in the job description','Add credentials in Jenkins and select them in the job','Make the repo public','Email the password'],1) +
    quiz('iqj5','What is the fastest way to trigger a Jenkins build on push?',['Poll SCM every hour','A GitHub webhook on push','Manual clicking','Sending an email'],1) +
    quiz('iqj6','Where do you see build logs in Jenkins?',['In the dashboard','In the Console Output of the build','In Git','In the plugin manager'],1) +
    quiz('iqj7','What is a Jenkins pipeline?',['A Git branch','A suite of plugins that supports CI/CD as code','A web server','A firewall'],1) +
    quiz('iqj8','What is the difference between CI and CD?',['They are the same','CI integrates/test on every push; CD delivers/deploys releases automatically','CD only builds code','CI only deploys'],1) +
    quiz('iqj9','What is the purpose of Poll SCM?',['Build once a day','Periodically check Git for changes and trigger builds','Deploy to production','Delete old builds'],1) +
    quiz('iqj10','Why use Jenkins credentials?',['To increase build speed','To securely store secrets used in jobs, not hard-code them','To install plugins','To create users'],1)},

{ id:'interview-k8s', section:'Interview Prep', title:'96. Kubernetes Interview Questions', tags:['Interview','3 min'],
  html:`<div class="def-box"><div class="label">Example</div><p>In a Kubernetes interview, expect questions on pods, deployments, services, scaling and how K8s differs from Docker.</p></div>
  <p style="color:#a6adc8;margin-bottom:1rem">Answer all the questions below.</p>` +
    quiz('iqk1','What is Kubernetes?',['A build tool','A container orchestrator for running, scaling and healing containers across a cluster','A database','A monitoring tool'],1) +
    quiz('iqk2','What is a Pod?',['A virtual machine','The smallest unit in Kubernetes — one or more containers','A type of service','A network cable'],1) +
    quiz('iqk3','What is the difference between a Pod and a Deployment?',['They are the same','A Deployment manages Pods — replicas, updates, healing','A Pod manages Deployments','Deployments only run on AWS'],1) +
    quiz('iqk4','What is a Service in Kubernetes?',['A firewall','A stable network endpoint that load-balances to pods','A container image','A build script'],1) +
    quiz('iqk5','Which command applies a YAML file in Kubernetes?',['docker apply','kubectl apply -f file.yaml','kube start','k8s run'],1) +
    quiz('iqk6','Why use Kubernetes instead of Docker alone?',['K8s is faster','K8s orchestrates containers across many hosts — scaling, healing, load balancing','Docker cannot run containers','K8s replaces Docker images'],1) +
    quiz('iqk7','What is a rolling update?',['Deleting all pods at once','Gradually replacing old pods with new ones without downtime','Scaling down to zero','Rebooting the cluster'],1) +
    quiz('iqk8','What is kubectl?',['A Docker command','The command-line tool for interacting with a Kubernetes cluster','A web browser','A build tool'],1) +
    quiz('iqk9','What is the purpose of replicas in a Deployment?',['To store data','To ensure a specific number of pods are running','To encrypt traffic','To create users'],1) +
    quiz('iqk10','What is a namespace in Kubernetes?',['A network cable','A logical partition for organizing resources in a cluster','A type of pod','A container image'],1)},

{ id:'interview-grafana', section:'Interview Prep', title:'97. Grafana & Monitoring Interview Questions', tags:['Interview','3 min'],
  html:`<div class="def-box"><div class="label">Example</div><p>In a monitoring interview, know Grafana, Prometheus, dashboards and why monitoring matters. Mention alerts and key metrics.</p></div>
  <p style="color:#a6adc8;margin-bottom:1rem">Answer all the questions below.</p>` +
    quiz('iqg1','What is monitoring?',['Slow servers down','Continuously watching system metrics to detect and fix issues early','Storing files','Managing DNS'],1) +
    quiz('iqg2','What is Grafana?',['A database','A visualization and dashboarding tool for monitoring data','A web server','A code editor'],1) +
    quiz('iqg3','What is Prometheus?',['Hosting apps','Collecting and storing time-series metrics','Managing DNS','Building containers'],1) +
    quiz('iqg4','How do Grafana and Prometheus work together?',['They are the same','Prometheus collects and stores metrics; Grafana visualizes them','Grafana stores metrics; Prometheus visualizes','Neither is used for monitoring'],1) +
    quiz('iqg5','What is a Grafana dashboard?',['A server','A collection of panels visualizing metrics from data sources','A database','A Docker image'],1) +
    quiz('iqg6','What are common metrics to monitor?',['Only disk space','CPU, memory, disk, network, latency and error rate','Only network speed','Only user count'],1) +
    quiz('iqg7','What is a PromQL query used for?',['Building containers','Querying metrics from Prometheus','Creating users','Installing plugins'],1) +
    quiz('iqg8','What is an alert in monitoring?',['A type of log file','A notification triggered when a metric crosses a threshold','A database record','A network cable'],1) +
    quiz('iqg9','What is the default port for Grafana?',['80','3000','443','8080'],1) +
    quiz('iqg10','Why set up monitoring in production?',['To slow down servers','To catch problems early, understand performance and plan capacity','To increase cost','To reduce security'],1)},

{ id:'interview-aws', section:'Interview Prep', title:'98. AWS Deep-Dive Interview Questions', tags:['Interview','4 min'],
  html:`<div class="def-box"><div class="label">Example</div><p>AWS interviews focus on EC2, S3, VPC, IAM, security groups and billing. Be ready to explain each service and when to use it.</p></div>
  <p style="color:#a6adc8;margin-bottom:1rem">Answer all the questions below.</p>` +
    quiz('iqa1','What is EC2?',['A storage service','A virtual server in AWS','A DNS service','A database'],1) +
    quiz('iqa2','What is the difference between S3 and EBS?',['They are the same','S3 is object storage; EBS is block storage attached to EC2','S3 is block storage; EBS is object storage','Both are databases'],1) +
    quiz('iqa3','What is a VPC?',['A firewall','An isolated virtual network in AWS with configurable IPs, subnets and routes','A storage bucket','A DNS record'],1) +
    quiz('iqa4','What makes a subnet public in AWS?',['Any IP range','Its route table has a route to an Internet Gateway','It contains a database','It uses IPv6'],1) +
    quiz('iqa5','What is a Security Group?',['A type of storage','A stateful virtual firewall for EC2 instances','A DNS record','A load balancer'],1) +
    quiz('iqa6','Security Group vs NACL?',['Same thing','SG is instance-level and stateful; NACL is subnet-level and stateless','NACL is instance-level; SG is subnet-level','Both are stateless'],1) +
    quiz('iqa7','What is IAM?',['Internet Access Manager','Identity and Access Management — controls who can do what in AWS','IP Address Mapping','Instance Auto Machine'],1) +
    quiz('iqa8','What is the principle of least privilege in IAM?',['Give everyone admin','Grant only the permissions needed for the task','No permissions at all','Only for root user'],1) +
    quiz('iqa9','Why set up a billing alarm in AWS?',['To make servers faster','To get notified before unexpected costs become large','To enable MFA','To create IAM users'],1) +
    quiz('iqa10','What is CloudWatch?',['A storage service','A monitoring service for AWS metrics, logs and alarms','A DNS service','A load balancer'],1)}
];
