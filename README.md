# [Masterlist of things to do for Week 4 is here](week4_masterlist.md)

# DSCI 541: Privacy, Ethics, and Security

The legal, ethical, and security issues concerning data, including aggregated data. Proactive compliance with rules and, in their absence, principles for the responsible management of sensitive data. Case studies.

## Course Learning Outcomes

By the end of the course, students will be able to:

1. Identify situations in which data is sensitive, assess the risks, and articulate a reasoned response.
2. Identify the pros and cons of situations in which data was collected for one purpose and later analyzed for other purposes.
3. Identify trade-offs in security and privacy.
4. Apply ethical considerations to case studies. Consider privacy, human dignity, harm, the public good, legal issues, the role of ethics boards, and various forms of consent.
5. Identify algorithmic bias, and recommend practical solutions to promote fairness.
6. Implement good security and privacy practices in data storage, use, and reporting.
7. Explain why good security is not a product, but rather a process and a mindset.
8. Argue for why security is complex and difficult, and why perfect security may be unachievable.

## Class Meetings

__Lectures__: Tuesdays and Thursdays, 9:30-10:50 (online on Blackboard Collaborate Ultra through Canvas)

__Labs__: Wednesday (L02 and L03) or Thursday (L01) from 14:00-16:00.

## Teaching team

| Position | Name  | Office Hour |
| :------: | :---: | :---------: | 
| Lecture instructor | Ed Knorr |Tuesdays and Fridays, 4:30-5:30 on Canvas Collab. Ultra |
| Guest lecturer (Lecture 2) | Orlin Vakarelov |  |
| MDS-V Lab instructor  | Firas Moosvi |  |
| MDS-CL Lab instructor  | Julian Brooke |  |
| Discussion Leader (TA) | Bruce Moghtader | |
| Discussion Leader (TA) | Joel Ostblom |  |
| Teaching assistant | Aarti Kashyap | Fridays from 1-2 PM on BBCU |
| Teaching assistant | Prithu |  |
| Teaching assistant | Andy Tai  | Fridays from 3-4 PM on BBCU| 
| Teaching assistant | Roger Lo (MDS-CL) |  |

## Assessments

You'll be evaluated as follows:

| Assessment | Weight | Deadline (where to submit) |
|--------------------|---------|---------|
| Participation (lecture worksheets/case studies) | 10%     | Sunday at Noon (Canvas) |
| Reading quizzes (4) | 10% | Sunday at Noon (Canvas) | 
| Lab 1 | 15%     | Sunday at Noon (GitHub AND Canvas|
| Lab 2 | 15%     | Sunday at Noon (Canvas) |
| Lab 3 | 15%     | Sunday at Noon (Canvas) |
| Lab 4 | 15%     | Sunday at Noon (Canvas) |
| Quiz | 20%      | April 28, 2020 from 11 - 11:45 AM (Canvas)|

## Reading "quizzes"

Note: "WMD" is our textbook, "Weapons of Math Destruction", by Cathy O'Neil.

Each week you will have a short reading quiz on some definitions from that week + pre-reading for the following week.
Note that this is NOT the only thing you have to read for this week (lectures may have additional short readings/videos and lab pre-readings are also additional).
These quizzes (on Canvas) are **open-book**, **untimed**, but due at the regular weekly deadine (Sunday at Noon).
Here is what you need to read for each quiz:

| Time | Readings | Comments |
| - | ---- | -------- |
| End of Week 1 | WMD Intro & chapter 10 | Definitions from Lectures 1 and 2 | 
| End of Week 2 | WMD Chapter 3 and 9 | Definitions from Lectures 3 and 4 |
| End of Week 3 | WMD Chapter 7 and 8 | Definitions from Lectures 5 and 6 |
| End of Week 4 | WMD Conclusions and Chapter 3 (yes, again) | Definitions from Lectures 7 and 8 |

Don't forget, in addition to the WMD readings, there will also be a handful of questions on definitions of key terms from lectures that week.

## Lectures and required readings

Note: "WMD" is our textbook, "Weapons of Math Destruction", by Cathy O'Neil.

|   #  |  Topics     | Case Study | Required Readings (before lecture) |
|------|-------------|-------| ----------------------|
|  1   | Privacy; types of sensitive data; assessing risks; anonymization, de-identification, and re-identification; linkage of datasets; k-anonymity; l-diversity. | N/A | WMD Intro & Chapter 10 |
|  2   | Ethics, legalities, and privacy (Philosophy guest lecturer: Dr. Orlin Vakarelov): privacy as theft; human dignity; information ethics; what is legal vs. what is ethical; professional and industry standards of ethics (e.g., codes of ethics); social good vs. individual harm, European Union's General Data Protection Regulation (GDPR). | N/A |There are 3 videos that you need to view for today's lecture in information ethics:<ol><li> ["The End of Privacy"](https://www.youtube.com/watch?v=NesTWiKfpD0)  by Michal Kosinski</li><li> ["The Power of Big Data and Psychographics"](https://www.youtube.com/watch?v=n8Dd5aVXLCc) by Alexander Nix of Cambridge Analytica </li><li>["Show Me Your Data and I'll Tell You Who You Are"](https://www.youtube.com/watch?time_continue=27&v=YYb1Dtc1B40) by Sandra Wachter</li></ol> |
|  3  | Database functional dependencies; the notion of security as a process and a mindset; the weakest link in a chain; security as a moving target; complexity and security; security terminology and examples; examples of privacy or ethics issues (e.g., short case study).| CS Admissions | WMD Chapter 3  | 
|  4   | More security concepts and examples;  cryptographic hash functions; symmetric and asymmetric encryption; examples of privacy or ethics issues (e.g., short case study). | Micro insurance | WMD Chapter 9  | 
|  5   | Continuation of cryptography and security concepts; more examples of privacy or ethics issues (e.g., short case study).| Credit Scores | WMD Chapter 8 |
|  6   | More security concepts and examples; access control; passwords;  MACs;  more examples of privacy or ethics issues (e.g., short case study).| Optimizing hours and costs | WMD Chapter 7 |
|  7   | Digital signatures; trust; public-key cryptography (PKI); RSA; digital certificates and certificate authorities; more examples of privacy or ethics issues (e.g., short case study).| Job Losses Due to AI | WMD Conclusion |
|  8   | SQL injection;  human factors including social engineering, trust, and "usable security"; risk management.| Targeted News  | N/A |

## Lab Details

For labs 2, 3, and 4 there will be pre-reading and/or pre-viewing. These items are subject to change, but we will post the materials on the Friday before the lab. Please make sure to review the materials carefully, taking notes. 

| Lab | Topic  | Pre-Reading | Pre-lab | Post-lab |
|-----|-------------|-----------|-----------|----------- |
| 1 | Anonymize and deidentify data; explore how much secondary information you need to identify an individual or entity; identify trade-offs between usefulness of data and having "too much" anonymity. | None | None | Commit Lab 1 on GitHub and submit release link on Canvas | 
| 2 | Case study in privacy and ethics. Students come prepared. Class-wide discussion. | <li>[The Facebook Dilemma - Part 2](https://www.youtube.com/watch?v=Lg4XW4c9AAc) OR [the transcript](https://www.pbs.org/wgbh/frontline/film/facebook-dilemma/transcript/)</li> <li>[An Amazon Echo May Be the Key to Solving a Murder Case](https://techcrunch.com/2016/12/27/an-amazon-echo-may-be-the-key-to-solving-a-murder-case/) (5 minutes read)</li> <li> [NSA and home hubs](https://www.theverge.com/2018/1/22/16920440/amazon-echo-google-home-nsa-voice-surveillance) (<5 minutes read)</li>| Write 6-10 points about the pre-reading and your position. Prepare to actively discuss in lab. |Submit a post-lab reflection on the debates and discussion during the lab.|
| 3 | Case study in privacy and ethics. Students come prepared. Class-wide discussion. | <li>[Hiring by Machine](https://aiethics.princeton.edu/wp-content/uploads/sites/587/2018/12/Princeton-AI-Ethics-Case-Study-5.pdf)</li> <li>[Capture Behavioural Engagement](https://www.youtube.com/watch?v=MjTZM7VQDzQ) </li> <li>[OkCupid Screen Scraping Case](https://www.forbes.com/sites/emmawoollacott/2016/05/13/intimate-data-of-70000-okcupid-users-released/#697305ea1e15)</li> | Write 6-10 points about the pre-reading and your position. Prepare to actively discuss in lab. | Submit a post-lab reflection on the debates and discussion during the lab. |
| 4 | Case study in privacy and ethics. Students come prepared. Class-wide discussion. | <li>[Clearview AI](https://www.youtube.com/watch?v=q-1bR3P9RAw&feature=youtu.be)</li> <li> Boston Dynamics Videos (see week4 masterlist of things to do) </li> | Write 6-10 points about the pre-reading and your position. Prepare to actively discuss in lab. | Submit a post-lab reflection on the debates and discussion during the lab. |

## Course References

### Required Text

[Weapons of Math Destruction:  How Big Data Increases Inequality and Threatens Democracy](http://tinyurl.com/y53rfp8u) by [Cathy O'Neil](https://twitter.com/mathbabedotorg), Crown (Penguin Random House), 2016.

### Optional, but useful and recommended
[Computer Security](https://www.amazon.ca/Introduction-Computer-Security-Michael-Goodrich/dp/0321512944) by Michael Goodrich & Robert Tamassia, Addison-Wesley, 2011 (2nd edition forthcoming). This is a great book that simplifies technical security terms. We've been recommending it as a reference for several years.

[Secrets & Lies](https://www.amazon.ca/Secrets-Lies-Digital-Security-Networked/dp/1119092434) by Bruce Schneier, Wiley, 2015 (15th anniversary edition) or the 2001 edition (about 97-98% the same, including the same page numbers, sections, and chapters). It has stood the test of time, and it is a relatively easy read:  partly technical, but having plenty of real-world examples. We used it as our main text for the previous 3 years. [You can also borrow it online, from the UBC Library](http://gw2jh3xr2c.search.serialssolutions.com/?sid=sersol&SS_jc=TC0001554461&title=Secrets%20and%20lies%20%3A%20digital%20security%20in%20a%20networked%20world).

### Additional links and resources

See the [links](links.md) file for even more Resources on Privacy, Ethics, and Security for Data Scientists New to Privacy, Ethics, and Security:
