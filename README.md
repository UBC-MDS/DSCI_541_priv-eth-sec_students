# DSCI-541: Privacy, Ethics, and Security

The legal, ethical, and security issues concerning data, including aggregated data. Proactive compliance with rules and, in their absence, principles for the responsible management of sensitive data. Case studies.


## Schedule

|    #       |  Topics     | Reading |
|------|-------------------|---------|
| 1    | Types of sensitive data; privacy; assessing risks; anonymization, de-identification, and re-identification; k-anonymity; l-diversity; functional dependencies | For homework, read Bruce Schneier's "Secrets and Lies": pages 29-41 (from the heading "Privacy Violations" to the end of Chapter 3), and pages 59-81 (all of Chapter 5).|
|  2   | Ethics, legalities, and privacy (guest lecturer: Dr. Orlin Vakarelov):  issues and case studies; ethical theories; information ethics; what is legal vs. what is ethical; social good vs. individual harm | Before today's ethics lecture on Feb. 7: view https://www.youtube.com/watch?v=NesTWiKfpD0 ("The End of Privacy") and https://www.youtube.com/watch?v=n8Dd5aVXLCc ("The Power of Big Data and Psychographics"), in that order.  Also, for the first or second ethics lecture, in any order, but definitely before Lab 2 on Feb. 26:  https://www.youtube.com/watch?v=CD5zfBcAHms&list=PLL80i9P61J-ManuconfcdVzfvPtE2Mo67&index=25 ("On Human Dignity as a Foundation for the Right to Privacy") |
| 3    | Ethics, legalities, and privacy (guest lecturer: Dr. Orlin Vakarelov): continuation of topics in information ethics; privacy vs. "freedom of information"; provincial and federal laws; professional and industry standards of ethics (e.g., codes of ethics); ethics boards; conflicts of interest; whistle-blowing | Before this class, finish watching the "Human Dignity ..." video from last day, if you haven't already done so. |
|  4   | The notion of security as a process and a mindset;  complexity and security;  weakest link in a chain;  security as a moving target; security terminology and examples | Before this class, read pages 29-41 (from the heading "Privacy Violations" to the end of Chapter 3), and pages 59-81 (all of Chapter 5) -- if you haven't already done so, from Lecture 1's homework.| 
| 5    | Trust, cryptographic hash functions; symmetric and asymmetric encryption; public-key infrastructure (PKI) | Before this class, read pages 84-125 (cryptography: all of Chapters 6-8 stopping at the heading "Security Models") and pages 135-147 (Chapter 9, stopping at the heading "Authentication Protocols"). | 
|  6   | Continuation of cryptography and security concepts; access control | Before this class, read pages 225-239 (all of Chapter 15: "Certificates and Credentials"). |
| 7    | Database security including SQL injections and permissions; Web security including cross-site scripting | Before this class:  pages 167b-201 (i.e., all of these:  Chapter 10 starting with the subsection "Web Security" going to the end of the chapter; then all of Chapter 11 ("Network Security"), and all of Chapter 12 ("Network Defenses"))|
|  8   | Backup and recovery; phishing; ransomware; logging, audit; Blockchain; human factors including social engineering and "usable security"; risk management | Before this class:  pages 255-269 (all of Chapter 17: "The Human Factor" and pages 334-352 (all of Chapter 22: "Product Testing and Verification")|

 

## Labs

|     | Lab topic   | Assignment | 
|-----|-------------|-----------|
| 1 | Anonymize and deidentify data; explore how much secondary information you need to identify an individual; identify trade-offs between usefulness of data and having "too much" anonymity. | Submit lab work (code, results, reflection piece).
| 2 | Case studies in ethics.  Students come prepared to discuss case studies in the lab.  Class-wide discussion.| For homework, students prepare a one-page report on a selected case study from the lab (TA chooses which, at the end of the lab). 
| 3 | Case studies in security and privacy, including real-world breaches.  Students come prepared:  (a) preliminary reading with brief student notes, and (b) class-wide discussion of 2-3 case studies.  Students suggest reasonable ways of improving security and privacy.  | For homework, students prepare a one-page report on a selected case study from the lab (TA chooses which, at the end of the lab).
| 4 | More case studies in security and privacy, including real-world security violations, privacy breaches, and other risks.  Students come prepared.  Class-wide discussion.  | For homework, students prepare a one-page report on a selected case study from the lab (TA chooses which, at the end of the lab).



## Learning Outcomes

By the end of the course, students will be able to:

1. Identify situations in which data is sensitive, assess the risks, and articulate a reasoned response.
2. Identify the pros and cons of situations in which data was collected for one purpose and later analyzed for other purposes.
3. Identify trade-offs in security and privacy.
4. Apply ethical theories to case studies.  Consider privacy, human dignity, harm, the public good, legal issues, the role of ethics boards, and consent.
5. Implement good security and privacy practices in data storage, use, and reporting.
6. Explain why good security is not a product, but rather a process and a mindset.
7. Argue for why security is complex and difficult, and why perfect security may be unachievable.


## Lecture Learning Objectives (Tentative, depends on how many of the lecture topics we can cover, subject to reordering)

1. 
    By the end of the lecture, students are expected to be able to:

      * Identify types of sensitive data and assess the risks.
      * Differentiate among anonymization, de-identification, and re-identification.  Provide examples where each may be necessary.
      * Describe ways of preventing inference attacks (e.g., cell suppression, generalization, and noise attacks).
      * Explain and apply k-anonymity and l-diversity to a small set of tables.  Explain why it may be difficult to determine an appropriate value for k and l.
      * Explain the trade-offs among data utility, privacy, data aggregation, and absolute anonymity.


2. 
    By the end of the lecture, students are expected to be able to:

      * Identify the qualities of a good argument.
      * Define "information ethics" and its relevance to a data scientist.
      * Explain how individuals can be harmed by data collection, analysis, and dissemination.  Suggest good practices.
      * Justify the protection, and roles, of human dignity and the public good, in making ethical decisions in data science.  Provide examples.


3. 
    By the end of the lecture, students are expected to be able to:

      * Analyze codes of ethics with respect to the kinds of problems they try to proactively address.  Identify reasons for possible non-compliance.
      * Given a domain-specific situation (e.g., health care, education, government) involving the public release of data, suggest an appropriate balance between privacy and "freedom of information".  Provide examples of policies in which "freedom of information" may harm individuals.
      * Provide moral arguments for and against whistle-blowing.

4. 
    By the end of the lecture, students are expected to be able to:

      * Argue for why good security is not a product, but rather a process and a mindset.
      * Provide a working definition of "privacy".
      * Identify and explain functional dependencies in a set of database tables, and explain how to mitigate risks associated with them.


5. 
    By the end of the lecture, students are expected to be able to:

    * Explain -- and provide examples that clearly describe -- security concepts such as:  access control, authorization, availability, confidentiality, data provenance, denial-of-service attack, eavesdropping, encryption, entropy, hash functions (e.g., SHA-256), man-in-the-middle attack, integrity, message authentication code (MAC), metadata, one-time pad, passphrase and password, password salt, pseudonymity, symmetric cryptosystem (i.e., private but shared key, including Advanced Encryption Standard (AES)), token (e.g., magnetic stripe card, smart card), two-factor authentication, and unicity distance.
    * Explain -- and provide examples that clearly describe -- cryptographic concepts such as: asymmetric (i.e., public-key) cryptography, certification authority, certificate revocation list, digital certificate, key management, non-repudiation, and public-key infrastructure (PKI).
    * Explain the strengths of each of asymmetric and symmetric cryptography.  Explain why they are frequently used together.
    * Explain why a good random number generator is essential to good security.

6. 
    By the end of the lecture, students are expected to be able to:

    * (complete the remaining learning goals for Lecture 5)
    * Explain -- and provide examples that clearly describe -- security concepts such as: base rate fallacy, biometrics, botnets, buffer overflow, challenge response, cookies, firewall, HTTPS, intrusion detection, IPsec, logic bomb, packet sniffing, phishing, proxy, ransomware, secure shell (SSH), spoofing, traffic analysis, Trojan Horse, tunneling, URL obfuscation, virus, and virtual private network (VPN).
    * Suggest workable ways to mitigate risk associated with the growing problems of phishing and ransomware.

7. 
    By the end of the lecture, students are expected to be able to:

    * (complete the remaining learning goals for lecture 6)
    * Provide examples of an SQL injection attack.
    * Explain how database security can be implemented using SQL at the individual, program, and role level.
    * Provide examples of a cross-site scripting attack.
    * Explain the use of cookies on the Internet.
 
     
8. 
    By the end of the lecture, students are expected to be able to:

    * Explain the need for different types of backup and recovery for databases, files, and folders -- including the role of backups in mitigating ransomware attacks.
    * Describe the pitfalls associated with phishing.
    * Describe the role of Blockchain, as a distributed ledger, in providing secure and auditable records for various applications.
    * Explain how probabilities can be used effectively in risk management.
    * Explain why trust and human factors play a big part in security.  Explain and justify the notion of "usable security".
    * Provide examples of security policies that are more along the lines of "security theater" than being effective.  Suggest reasons for why the public buys into such policies.
    * Determine how security, privacy, and ethics interact.  Determine the responsibilities of data scientists in these areas.  Argue for why well-thought-out policies in all of these areas will benefit society.

    

## Required Text
[Secrets & Lies](https://www.amazon.ca/Secrets-Lies-Digital-Security-Networked/dp/1119092434) by Bruce Schneier, Wiley, 2015 (15th anniversary edition) or the 2001 edition (about 97-98% the same, including page numbers, sections, and chapters).  We will read about 60% of this book during the course.

## Required short course (for labs)
[Feminist Quantitative Data Analysis](https://app.ruzuku.com/courses/25230/) by Heather Krause, presented [here](http://aea365.org/blog/feminist-issues-in-evaluation-tig-week-quantitative-analysis-from-a-feminist-perspective-by-heather-krause/)

## Optional but Useful and Recommended Textbook
[Computer Security](https://www.amazon.ca/Introduction-Computer-Security-Michael-Goodrich/dp/0321512944) by Michael Goodrich & Robert Tamassia, Addison-Wesley, 2011 (2nd edition forthcoming).

## Additional Reference Material
* [Bruce Schneier interview in the Harvard Gazette](https://news.harvard.edu/gazette/story/2017/08/when-it-comes-to-internet-privacy-be-very-afraid-analyst-suggests/)
* [Example webcam cover](https://www.amazon.ca/Webcam-Cover-Privacy-MacBooks-Smartphones/dp/B01MD2J68C/)
* ACM Code of Ethics, draft 3, 2018.  https://ethics.acm.org/wp-content/uploads/2017/12/diff3.pdf?32ddaa
* Baase, Sara. A Gift of Fire: Social, Legal, and Ethical Issues in Computer Technology, 4th edition. Pearson, 2012.
* Berman, Jules J.  Principles of Big Data: Preparing, Sharing, and Analyzing Complex Information.  Morgan-Kaufmann (Elsevier), 2013.
* Floridi, Luciano.  Information: A Very Short Introduction.  Oxford University Press, 2010.
* Floridi, Luciano.  The Ethics of Information. Oxford University Press, 2015.
* Quinn, Michael J., Ethics for the Information Age, 7th edition. Pearson, 2016. (https://www.amazon.ca/Ethics-Information-Age-Michael-Quinn/dp/0134296540)
* Schneier, Bruce. Data and Goliath: The Hidden Battles to Collect Your Data and Control Your World. Norton, 2015.
* Schneier, Bruce. Liars & Outliers: Enabling the Trust that Society Needs to Survive. Wiley 2014.
* Topol, Eric. The Patient Will See You Now: The Future of Medicine is in Your Hands.  Basic Books, 2015.
* Vallor, Shannon and Narayanan, Arvind.  An Introduction to Software Engineering Ethics.  Markkula Center for Applied Ethics.  Santa Clara University.  https://www.scu.edu/ethics/focus-areas/more/engineering-ethics/an-introduction-to-software-engineering-ethics/
* Wachter, Robert.  The Digital Doctor: Hope, Hype, and Harm at the Dawn of Medicine's Computer Age.  McGraw-Hill, 2015.
* Various free online resources, available on the Internet. For example:
  * Abelson, Hal; Ledeen, Ken; and Lewis, Harry. Blown to Bits: Your Life, Liberty, and Happiness after the Digital Explosion. Addison-Wesley, 2008. http://www.bitsbook.com/excerpts/.
  * Geist, Michael. http://www.michaelgeist.ca/blog/ (blog, privacy, ethics, Canadian focus)
  * Krebs, Brian. https://krebsonsecurity.com/ (blog on security)
  * Schneier, Bruce. Crypto-Gram Monthly Blog and Archives. https://www.schneier.com/crypto-gram/ (blog on security, privacy, ethics)  
  * Fairness, Accountability, and Transparency in Machine Learning https://www.fatml.org/  
  * A work-in-progress (get involved!) "A Code of Ethics for Data Science". Discussion in Slack. Presented [here](https://medium.com/@dpatil/a-code-of-ethics-for-data-science-cda27d1fac1)  
  * The AI Now Institute in New York https://ainowinstitute.org/ (Kate Crawford!)  
  * Oxford Internet Institute https://www.oii.ox.ac.uk/ (Luciano Floridi!)  
