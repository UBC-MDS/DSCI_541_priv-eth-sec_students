# DSCI-541: Privacy, Ethics, and Security

The legal, ethical, and security issues concerning data, including aggregated data. Proactive compliance with rules and, in their absence, principles for the responsible management of sensitive data. Case studies.


## Schedule

|    #       |  Topics     | Reading |
|------|-------------------|---------|
| 1    | Types of sensitive data; assessing risks; anonymization, de-identification, and re-identification; k-anonymity, l-diversity | n/a |
|  2   | The notion of security as a process and a mindset;  complexity and security;  weakest link in a chain;  security as a moving target; security terminology and examples | pp. 29-41 (from heading "Privacy Violations" to the end of Chap. 3, and pp. 59-81 (all of Chap. 5)) | 
| 3    | Hash functions; symmetric and asymmetric encryption; public-key infrastructure (PKI) | pp. 84-125 (cryptography:  all of Chap. 6 (and its preceding page), and all of Chap. 7 stopping at heading "Security Models") and pp. 135-147 (Chap. 9 stopping at heading "Authentication Protocols") | 
|  4   | Continuation of cryptography and security concepts; access control | For February 28:  pp. 225-239 (All of Chapter 15: "Certificates and Credentials") |
| 5    | Finish cryptographic security; backup and recovery; database security including permissions and views (e.g., restricting access by rows/columns); logging; proactive data management (e.g., storage, use, reporting); physical and logical security; network security; phishing; ransomware | For March 1:  pp. 167b-201 (Chap. 10 starting with the subsection "Web Security" going to the end of the chapter; then all of Chap. 11 ("Network Security") and all of Chap. 12 ("Network Defenses"))|
|  6   | Ethics, legalities, and privacy (guest lecturer: Dr. Orlin Vakarelov):  issues and case studies; ethical theories; information ethics; what is legal vs. what is ethical; social good vs. individual harm | Before the ethics lecture on Mar. 6: https://www.youtube.com/watch?v=zKg0nD7DMZE and https://www.youtube.com/watch?v=n8Dd5aVXLCc in that order.  Also, for the first lecture, in any order, but definitely before the Mar. 9 lab:  https://www.youtube.com/watch?v=CD5zfBcAHms&list=PLL80i9P61J-ManuconfcdVzfvPtE2Mo67&index=25 |
| 7  | Ethics, legalities, and privacy (guest lecturer: Dr. Orlin Vakarelov): continuation of topics in information ethics; privacy vs. "freedom of information"; provincial and federal laws; professional and industry standards of ethics (e.g., codes of ethics); ethics boards; conflicts of interest; whistle-blowing |  |
|  8   | Continue from Lecture 5;  best practices in security; human factors including social engineering, trust, and "usable security"; risk management; interdependence of security, privacy, and ethics policies | For March 13:  pp. 255-269 (all of Chapter 17: "The Human Factor" and pp. 334-352 (all of Chapter 22: "Product Testing and Verification")|

 

## Labs

|     | Lab topic   | Assignment | 
|-----|-------------|-----------|
| 1 | Anonymize and deidentify data; explore how much secondary information you need to identify an individual; identify trade-offs between usefulness of data and having "too much" anonymity. | Submit lab work (code, results, reflection piece).
| 2 | Case studies in security and privacy, including real-world breaches.  Students come prepared to discuss case studies in the lab:  (a) preliminary reading with brief student notes, and (b) class-wide discussion of 2-3 case studies.  Students suggest reasonable ways of improving security and privacy.  | For homework, students prepare a one-page report on a selected case study from the lab (TA chooses which, at the end of the lab).
| 3 | Short quiz based on lecture topics.  More case studies in security and privacy, including real-world security violations, privacy breaches, and other risks.  Students come prepared.  Class-wide discussion.  | For homework, students prepare a one-page report on a selected case study from the lab (TA chooses which, at the end of the lab).
| 4 | Case studies in ethics and privacy.  Students come prepared.  Class-wide discussion.| For homework, students prepare a one-page report on a selected case study from the lab (TA chooses which, at the end of the lab). 



## Learning Outcomes

By the end of the course, students will be able to:

1. Identify situations in which data is sensitive, assess the risks, and articulate a reasoned response.
2. Identify the pros and cons of situations in which data was collected for one purpose and later analyzed for other purposes.
3. Identify trade-offs in security and privacy.
4. Apply ethical theories to case studies.  Consider privacy laws, legal issues, ethics boards, and consent.
5. Implement good security and privacy practices in data storage, use, and reporting.
6. Explain why good security is not a product, but rather a process and a mindset.
7. Argue for why security is complex and difficult, and why perfect security may be unachievable.


## Lecture Learning Objectives (Tentative, depends on how many of the lecture topics we can cover)

1. 
    By the end of the lecture, students are expected to be able to:

      * Identify types of sensitive data and assess the risks.
      * Differentiate among anonymization, de-identification, and re-identification.  Provide examples where each may be necessary.
      * Describe ways of preventing inference attacks (e.g., cell suppression, generalization, and noise attacks).
      * Explain and apply k-anonymity and l-diversity to a small set of tables.  Explain why it may be difficult to determine an appropriate value for k and l.

 
2. 
    By the end of the lecture, students are expected to be able to:

      * Identify the trade-offs and difficulties with respect to data usefulness and having too-much privacy.
      * Argue for why good security is not a product, but rather a process and a mindset.
      * Provide a working definition of "privacy".
      * Identify and explain functional dependencies in a set of database tables, and explain how to mitigate risks associated with them.


3. 
    By the end of the lecture, students are expected to be able to:

    * Explain -- and provide examples that clearly describe -- security concepts such as:  access control, authorization, availability, confidentiality, data provenance, denial-of-service attack, eavesdropping, encryption, entropy, hash functions (e.g., SHA-256), man-in-the-middle attack, integrity, message authentication code (MAC), metadata, one-time pad, passphrase and password, password salt, pseudonymity, symmetric cryptosystem (i.e., private but shared key, including Advanced Encryption Standard (AES)), token (e.g., magnetic stripe card, smart card), two-factor authentication, and unicity distance.
    * Explain -- and provide examples that clearly describe -- cryptographic concepts such as: asymmetric (i.e., public-key) cryptography, certification authority, certificate revocation list, digital certificate, key management, non-repudiation, and public-key infrastructure (PKI).
    * Explain the strengths of each of asymmetric and symmetric cryptography.  Explain why they are frequently used together.
    * Explain why a good random number generator is essential to good security.

4. 
    By the end of the lecture, students are expected to be able to:

    * (complete the remaining learning goals for Lecture 3)
    * Explain -- and provide examples that clearly describe -- security concepts such as: base rate fallacy, biometrics, botnets, buffer overflow, challenge response, cookies, firewall, HTTPS, intrusion detection, IPsec, logic bomb, packet sniffing, phishing, proxy, ransomware, secure shell (SSH), spoofing, traffic analysis, Trojan Horse, tunneling, URL obfuscation, virus, and virtual private network (VPN).
    * Suggest workable ways to mitigate risk associated with the growing problems of phishing and ransomware.

5. 
    By the end of the lecture, students are expected to be able to:

    * Provide examples of an SQL injection attack.
    * Explain how views provide security in a database.  Provide examples.
    * Explain how database security can be implemented using SQL at the individual, program, and role level.
    * Explain the need for different types of backup and recovery (e.g., full, incremental, point-in-time) for databases and for individual files and folders.  Identify legal requirements with respect to retention and audit.
    * Evaluate security standards documents and privacy policies for an institution such as a university or a hospital.
    * Explain -- and provide examples that clearly describe -- security concepts such as: CAPTCHA, CERT advisory, penetration testing, physical security, social engineering, vulnerability, and zero-day attack.   

6. 
    By the end of the lecture, students are expected to be able to:

      * Identify the qualities of a good argument.
      * Apply the following workable ethical theories to case studies: subjective relativism, cultural relativism, divine command theory, ethical egoism, Kantianism, act utilitarianism (and the Principle of Utility (Greatest Happiness Principle)), rule utilitarianism, social contract theory, and virtue ethics.

7. 
    By the end of the lecture, students are expected to be able to:

      * Analyze codes of ethics with respect to the kinds of problems they try to proactively address.  Identify reasons for possible non-compliance.
      * Given a domain-specific situation (e.g., health care, education, government) involving the public release of data, suggest an appropriate balance between privacy and "freedom of information".  Provide examples of policies in which "freedom of information" may harm individuals.
      * Provide moral arguments for and against whistle-blowing.
      
8. 
    By the end of the lecture, students are expected to be able to:

    * Identify many "best practices" in security.
    * Explain how probabilities can be used effectively in risk management.
    * Explain why trust and human factors play a big part in security.  Explain and justify the notion of "usable security".
    * Provide examples of security policies that are more along the lines of "security theater" than being effective.  Suggest reasons for why the public buys into such policies.
    * Determine how security, privacy, and ethics interact.  Determine the responsibilities of data scientists in these areas.  Argue for why well-thought-out policies in all of these areas will benefit society.

    

## Required Text
[Secrets & Lies](https://www.amazon.ca/Secrets-Lies-Digital-Security-Networked/dp/1119092434) by Bruce Schneier, Wiley, 2015 (15th anniversary edition) or the 2001 edition (about 97-98% the same).  We will read about 60% of this book during the course.

## Optional but Useful/Recommended
[Computer Security](https://www.amazon.ca/Introduction-Computer-Security-Michael-Goodrich/dp/0321512944) by Michael Goodrich & Robert Tamassia, Addison-Wesley, 2011 (2nd edition forthcoming)

[Ethics for the Information Age](https://www.amazon.ca/Ethics-Information-Age-Michael-Quinn/dp/0134296540) by Michael J. Quinn, 7th edition, Pearson, 2017 (earlier editions are also fine)

## Additional Reference Material
* [Bruce Schneier interview in the Harvard Gazette](https://news.harvard.edu/gazette/story/2017/08/when-it-comes-to-internet-privacy-be-very-afraid-analyst-suggests/)
* [Example webcam cover](https://www.amazon.ca/Webcam-Cover-Privacy-MacBooks-Smartphones/dp/B01MD2J68C/)
* Baase, Sara. A Gift of Fire: Social, Legal, and Ethical Issues in Computer Technology, 4th edition. Pearson, 2012.
* Berman, Jules J.  Principles of Big Data: Preparing, Sharing, and Analyzing Complex Information.  Morgan-Kaufmann (Elsevier), 2013.
* Cullis, Pieter.  The Personalized Medicine Revolution: How Diagnosing and Treating Disease are about to Change Forever.  Greystone, 2015.
* Floridi, Luciano.  The Ethics of Information. Oxford University Press, 2015.
* Rosenberg, Richard. The Social Impact of Computers, 4th edition. Emerald Group, 2004.
* Schneier, Bruce. Data and Goliath: The Hidden Battles to Collect Your Data and Control Your World. Norton, 2015.
* Topol, Eric. The Patient Will See You Now: The Future of Medicine is in Your Hands.  Basic Books, 2015.
* Vallor, Shannon and Narayanan, Arvind.  An Introduction to Software Engineering Ethics.  Markkula Center for Applied Ethics.  Santa Clara University.  https://www.scu.edu/ethics/focus-areas/more/engineering-ethics/an-introduction-to-software-engineering-ethics/
* Wachter, Robert.  The Digital Doctor: Hope, Hype, and Harm at the Dawn of Medicine's Computer Age.  McGraw-Hill, 2015.
* Various free online resources, available on the Internet. For example:
  * Abelson, Hal; Ledeen, Ken; and Lewis, Harry. Blown to Bits: Your Life, Liberty, and Happiness after the Digital Explosion. Addison-Wesley, 2008. http://www.bitsbook.com/excerpts/.
  * Geist, Michael. http://www.michaelgeist.ca/blog/ (blog, privacy, ethics, Canadian focus)
  * Krebs, Brian. https://krebsonsecurity.com/ (blog on security)
  * Schneier, Bruce. Crypto-Gram Monthly Blog and Archives. https://www.schneier.com/crypto-gram/ (blog on security, privacy, ethics)
