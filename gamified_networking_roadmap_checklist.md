# Gamified Networking Roadmap Checklist

**Goal:** go from **OSI beginner** → **actually solid at networking basics**  
**Style:** short, strict watch order, practical, gamified  
**Rule:** **watch → comments → quick notes → Reddit check → move on**

---

# YOUR RULES
- [ ] Watch the video fully
- [ ] Read top comments for hidden tips
- [ ] Search Reddit after each topic:
  - `site:reddit.com <topic> beginner tips`
  - `site:reddit.com <topic> common mistakes`
- [ ] Write **3 bullet notes max**
- [ ] If confused: rewatch only after finishing the topic block

---

# XP SYSTEM
- Beginner video = **10 XP**
- Main topic video = **20 XP**
- Practice/lab = **30 XP**
- Rewatch = **10 XP**
- Finish a full section = **+50 XP bonus**

## Levels
- [ ] **Level 1 — Cable Goblin** → 0 XP
- [ ] **Level 2 — Packet Peasant** → 150 XP
- [ ] **Level 3 — IP Survivor** → 350 XP
- [ ] **Level 4 — Router Goblin** → 650 XP
- [ ] **Level 5 — Network Apprentice** → 1000 XP
- [ ] **Level 6 — Subnet Demon** → 1400 XP
- [ ] **Level 7 — DNS Warlock** → 1800 XP
- [ ] **Level 8 — Traffic Wizard** → 2300 XP

---

# PHASE 1 — FOUNDATION

## 1) OSI beginner start
- [ ] **Watch:** OSI Model Explained | PowerCert Animated Videos  
  Link: https://www.youtube.com/watch?v=vv4y_uOneC0  
  XP: 20

- [ ] **Watch:** OSI Model Made Easy  
  Link: https://www.youtube.com/watch?v=x0et8kjp_ac  
  XP: 10

- [ ] **Rewatch one of the two after finishing Phase 1**  
  XP: 10

## 2) What happens when you open a website?
- [ ] **Watch:** What Happens When You Type a URL Into Your Browser? | ByteByteGo  
  Link: https://www.youtube.com/watch?v=0y6FtKsg6J4  
  XP: 20

- [ ] **Action:** explain this in your own words:
  - DNS lookup
  - getting the IP
  - router sends traffic
  - website replies

XP bonus if you can explain it without notes: **+20**

## 3) Core network basics
- [ ] **Watch:** MAC Address vs IP Address  
  Link: https://www.youtube.com/watch?v=5WfiTHiU4x8  
  XP: 20

- [ ] **Watch:** Hub, Switch, Router, Bridge, Gateway  
  Link: https://www.youtube.com/watch?v=1z0ULvg_pW8  
  XP: 20

- [ ] **Watch:** Ports and Protocols Explained  
  Link: https://www.youtube.com/watch?v=g2fT-g9PX9o  
  XP: 20

**PHASE 1 COMPLETE BONUS: +50 XP**

---

# PHASE 2 — IPv4 + SUBNETTING

## 4) IPv4 basics
- [ ] **Watch:** IP Addressing and Subnetting for Beginners  
  Link: https://www.youtube.com/watch?v=BWZ-MHIhqjM  
  XP: 20

- [ ] **Understand these before moving on:**
  - [ ] Public vs Private IP
  - [ ] Network vs Host
  - [ ] Subnet mask
  - [ ] `/24`, `/16`, `/8`

## 5) Subnetting (important)
### Main series
- [ ] **Watch:** Subnetting Mastery Part 1 | Practical Networking  
  Link: https://www.youtube.com/watch?v=BWZ-MHIhqjM  
  XP: 20

- [ ] **Watch:** Subnetting Mastery Part 2  
  Link: https://www.youtube.com/results?search_query=Practical+Networking+Subnetting+Mastery+Part+2  
  XP: 20

- [ ] **Watch:** Subnetting Mastery Part 3  
  Link: https://www.youtube.com/results?search_query=Practical+Networking+Subnetting+Mastery+Part+3  
  XP: 20

- [ ] **Watch:** Subnetting Mastery Part 4  
  Link: https://www.youtube.com/results?search_query=Practical+Networking+Subnetting+Mastery+Part+4  
  XP: 20

### Practice
- [ ] **Practice:** https://subnetipv4.com/  
  Goal:
  - [ ] find network address
  - [ ] find broadcast
  - [ ] find host range
  - [ ] count usable hosts

XP for 20 correct subnet questions: **+80**

**PHASE 2 COMPLETE BONUS: +50 XP**

---

# PHASE 3 — DNS + DHCP

## 6) DNS
- [ ] **Watch:** DNS Explained | PowerCert Animated Videos  
  Link: https://www.youtube.com/watch?v=mpQZVYPuDGU  
  XP: 20

- [ ] **Learn these records:**
  - [ ] A
  - [ ] AAAA
  - [ ] CNAME
  - [ ] MX
  - [ ] NS
  - [ ] TXT

- [ ] **Reddit check:**  
  Search:
  - `site:reddit.com DNS common mistakes`
  - `site:reddit.com why is DNS hard`

## 7) DHCP
- [ ] **Watch:** DHCP Explained | PowerCert Animated Videos  
  Link: https://www.youtube.com/watch?v=e6-TaH5bkjo  
  XP: 20

- [ ] **Know this flow:**
  - [ ] Discover
  - [ ] Offer
  - [ ] Request
  - [ ] Acknowledge

- [ ] **Know this too:**
  - [ ] lease
  - [ ] reservation
  - [ ] static vs dynamic IP

**PHASE 3 COMPLETE BONUS: +50 XP**

---

# PHASE 4 — TCP / UDP / PORTS / NAT

## 8) TCP vs UDP
- [ ] **Watch:** TCP vs UDP Explained  
  Link: https://www.youtube.com/results?search_query=TCP+vs+UDP+PowerCert  
  XP: 20

- [ ] **Memorize these ports:**
  - [ ] 80 = HTTP
  - [ ] 443 = HTTPS
  - [ ] 53 = DNS
  - [ ] 67/68 = DHCP
  - [ ] 22 = SSH
  - [ ] 3389 = RDP

## 9) NAT
- [ ] **Watch:** NAT Explained  
  Link: https://www.youtube.com/results?search_query=NAT+explained+PowerCert  
  XP: 20

- [ ] **Understand:**
  - [ ] why private IPs work at home
  - [ ] how one public IP can serve many devices

**PHASE 4 COMPLETE BONUS: +50 XP**

---

# PHASE 5 — ROUTING

## 10) Routing basics
- [ ] **Watch:** Routing Basics | Jeremy's IT Lab  
  Link: https://www.youtube.com/results?search_query=Jeremy%27s+IT+Lab+routing+basics  
  XP: 20

- [ ] **Watch:** Static Routing Lab | Jeremy's IT Lab  
  Link: https://www.youtube.com/watch?v=YCv4-_sMvYE  
  XP: 30

- [ ] **Understand:**
  - [ ] routing table
  - [ ] next hop
  - [ ] default route `0.0.0.0/0`
  - [ ] interface
  - [ ] metric

## 11) Routing table practice
- [ ] On Windows run:
  - [ ] `route print`
  - [ ] `tracert 8.8.8.8`
  - [ ] `ping 8.8.8.8`

- [ ] On Linux run:
  - [ ] `ip route`
  - [ ] `traceroute 8.8.8.8`
  - [ ] `ping 8.8.8.8`

XP if you understand your default gateway for real: **+40**

**PHASE 5 COMPLETE BONUS: +50 XP**

---

# PHASE 6 — IPv6

## 12) IPv6 basics
- [ ] **Watch:** IPv6 Explained  
  Link: https://www.youtube.com/results?search_query=IPv6+explained+PowerCert  
  XP: 20

- [ ] **Understand:**
  - [ ] hex numbers
  - [ ] shortening zeros
  - [ ] `::`
  - [ ] `/64`
  - [ ] why IPv6 exists

- [ ] **Goal:** be able to read an IPv6 address without panicking

**PHASE 6 COMPLETE BONUS: +50 XP**

---

# PHASE 7 — REAL PRACTICE

## 13) Wireshark
- [ ] **Watch:** Wireshark Beginner Tutorial  
  Link: https://www.youtube.com/results?search_query=Wireshark+beginner+tutorial  
  XP: 20

- [ ] **Do this:**
  - [ ] open Wireshark
  - [ ] start capture
  - [ ] open a website
  - [ ] find DNS traffic
  - [ ] find TCP traffic

## 14) Packet Tracer
- [ ] **Install:** Cisco Packet Tracer  
  Link: https://www.netacad.com/resources/lab-downloads  
  XP: 10

- [ ] **Watch:** Packet Tracer Beginner Tutorial  
  Link: https://www.youtube.com/results?search_query=Packet+Tracer+beginner+tutorial  
  XP: 20

- [ ] **Do this lab:**
  - [ ] 2 PCs
  - [ ] 1 switch
  - [ ] assign IPs
  - [ ] ping between devices

- [ ] **Next lab:**
  - [ ] add router
  - [ ] create 2 networks
  - [ ] make them talk

XP for first working lab: **+100**

**PHASE 7 COMPLETE BONUS: +80 XP**

---

# COMMAND QUESTS

## Windows
- [ ] `ipconfig /all`
- [ ] `ping google.com`
- [ ] `nslookup google.com`
- [ ] `arp -a`
- [ ] `route print`
- [ ] `netstat -ano`

## Linux
- [ ] `ip a`
- [ ] `ip route`
- [ ] `ping google.com`
- [ ] `nslookup google.com`
- [ ] `ss -tulnp`

XP for understanding what each command shows: **+120**

---

# REDDIT QUESTS
Do these after each topic:
- [ ] Search: `site:reddit.com <topic> beginner mistakes`
- [ ] Search: `site:reddit.com <topic> best way to learn`
- [ ] Save 1 useful tip
- [ ] Ignore nerd ego wars and certification flexing

---

# FINAL BOSS CHECK
If you can explain all of this simply, you’re no longer “just a beginner”:

- [ ] What happens when you open a website
- [ ] Difference between MAC and IP
- [ ] What subnetting does
- [ ] What DNS does
- [ ] What DHCP does
- [ ] TCP vs UDP
- [ ] What a router does
- [ ] What a routing table is
- [ ] Why NAT exists
- [ ] Why IPv6 exists

**If yes: you’re actually building real networking understanding.**

---

# OPTIONAL EXTRA MODE (if you want to go harder later)
After all this, move into:
- [ ] VLANs
- [ ] Switching
- [ ] ARP deeper
- [ ] Firewalls
- [ ] ACLs
- [ ] CCNA full track
- [ ] Home lab / real router config

---

# YOUR STREAK TRACKER
- [ ] Day 1
- [ ] Day 2
- [ ] Day 3
- [ ] Day 4
- [ ] Day 5
- [ ] Day 6
- [ ] Day 7
- [ ] Day 8
- [ ] Day 9
- [ ] Day 10

---

# RULE
**Do not binge-watch like a zombie.**
If you don’t practice, you’ll forget half of it.

Best rhythm:
- **1–3 videos a day**
- **1 practice thing after**
- **1 quick rewatch later**

Done > perfect.
