---
output:
  html_document: default
  pdf_document: default
---
# DSCI 541, Privacy, Ethics and Security:
# Final Quiz

You have 45 minutes. To avoid a lot of noise during the last minutes of the quiz, I ask you to wait here until the quiz is over (consider it a little courtesy for your peers).

Most questions are either short answers or multiple choice. Remember that the quiz is **closed book**. If you believe a question is ambiguous or in error, you are invited to write down any reasonable assumption you had to take in order to provide an answer, or in general to argument your answer.


---------------


##### Metadata
rubric={quiz:1}


Which one of the following is least likely to be classified as **meta**data?

a)	The contents (the entry values) of a record in the _Orders_ table of a restaurant database  
b)	The number of records stored in a table in a database  
c)	The date and time that an e-mail message was sent  
d)	The GPS location of a photograph taken by a digital camera  

>  
>  _Your answer goes here._ 
> 

##### Inforgs
rubric={quiz:1}

What is, in the vocabulary of Luciano Floridi, an _inforg_? Define it.

>  
>  _Your answer goes here._ 
> 


##### Views on Privacy
rubric={quiz:1}

Name three complementary foundations for the value of Privacy? (we called them "____ views" in the lectures)

>  
>  _Your answer goes here._ 
> 


##### Provenance
rubric={quiz:1}

Define the term data provenance, using an example to explain your points.  Why is provenance highly relevant to data science?


>  
>  _Your answer goes here._ 
> 

##### l-diversity
rubric={quiz:1}

Provide a short definition and explanation (or example) of l-diversity.


>  
>  _Your answer goes here._ 
> 

##### VPN
rubric={quiz:1}

What is the purpose of a Virtual Private Network (VPN)?  Choose the best answer.

a)	It stores all files locally (on your own machine or on a Local Area Network).  
b)	It means you work in a "sandbox" or a protective environment.  For example, when the VPN is active, you have no access to the external Internet outside of UBC, and outside applications and hackers have no access to your UBC files from the Internet.  
c)	It is a more secure Web browser than Firefox, Chrome, Internet Explorer, or Safari, etc.  
d)	It creates a secure connection over a public network.  
e)	It creates digital certificates.  


>  
>  _Your answer goes here._ 
> 
##### Committing to a new cryptographic algorithm
rubric={quiz:1}

All except for one of the following sentences describe why it takes so long for security experts to "buy-in" to (i.e., endorse, commit to) a new cryptographic algorithm.  Identify the one sentence below which is **not** correct.

a)	The new algorithm needs to be peer-reviewed by a sufficiently large body of researchers.  
b)	Like a new drug that is used to treat a given disease, the algorithm needs to be extensively tested to see that it works, and that it doesn't introduce any potentially harmful issues (like security side effects or unintended consequences).  
c)	It is really hard to develop a strong cryptographic algorithm, and it is believed that relatively few people are capable of doing so.  
d)	Brute-force programs take a long time to run, and we need to wait for such programs to finish.  
e)	Past track record, or skepticism:  Almost every newly proposed cryptographic algorithm has been broken when released to the public.  


>  
>  _Your answer goes here._ 
>  

##### confidential message
rubric={quiz:1}

Alice wants to send Bob a very short, but confidential message, like her phone number or bank balance. She encrypts it with her private key, and then sends Bob an e-mail that contains both the encrypted message and some plaintext instructions telling Bob to use her (Alice's) public key to decrypt the message.  What is the biggest problem with the security approach outlined in this example?

a)	Alice made the mistake of using public-key encryption, when she should have used symmetric encryption instead.  
b)	There are too many steps in it, and it may never be able to be decrypted by the recipient.  
c)	Alice should not have sent the encrypted message as an attachment to an e-mail; she should have left the encrypted message on a Web page or Dropbox, etc.  
d)	Alice should have used her public key instead of her private key.  
e)	Alice should have used Bob's public key instead of her private key.  


>  
>  _Your answer goes here._ 
>  

##### cryptography
rubric={quiz:1}

Which one of the following statements about cryptography is **not** correct?

a)	The plaintext is the output that results from correctly decrypting a secret message.  
b)	The ciphertext is the encrypted form of a message.  
c)	Generally speaking, the greater the number of bits in a secret key, the less likely it is that a hacker will be able to decrypt a secret message.  
d)	Header information (e.g., date, time, sender ("from"), destination ("to")) in an e-mail should be encrypted before it is sent on the Internet.  
e)	Symmetric cryptography requires both communicating partners to know the same key.


>  
>  _Your answer goes here._ 
>  

##### public-key (asymmetric) cryptography
rubric={quiz:1}

Which one of the following statements are true about public-key (asymmetric) cryptography?  Answer with the choice that best completes the following sentence.  Public-key cryptography:


a)	allows us to communicate privately with people we haven?t met.  
b)	is used to verify checksums (e.g., an ISBN book number, credit card number, valid zip code or postal code).  
c)	is a good example of a hash function.  
d)	is considered to be unbreakable for any key over about 32 bits in length.  
e)	is a form of audit commonly used in banking systems.  

>  
>  _Your answer goes here._ 
> 

##### SQL permissions
rubric={quiz:1}

In SQL, with respect to assigning permissions on a database table (by a person of appropriate authority):   Select all the true answers

a)	The GRANT statement can be used to give a user SELECT (read) access to selected columns in a specific table.  
b)	The GRANT statement can be used to give a user UPDATE (write) access to a table.  
c)	The REVOKE statement can be used to take away privileges from an existing user.  
d)	Cookies are another way of giving permissions to a user for access to a database table.  


>  
>  _Your answer goes here._ 
> 

##### Open the door (Optional)
rubric={quiz:1}

In the video we saw during Lecture 8, namely the video clip with the baby crying in the background, what was the "mom" (Jess) trying to do?

a)	Determine a user's private key.  
b)	Demonstrate the use of a man-in-the-middle attack to intercept and change a message being communicated.  
c)	Show the shortcomings associated with digital certificates -- in particular, why they can't be trusted.  
d)	Use social engineering tricks to gain access to someone's e-mail account.  
e)	Use SQL Injection techniques to gain access to confidential information in a database.  

>  
>  _Your answer goes here._ 
> 

##### Functional Dependency (Optional)
rubric={quiz:1}

Consider the following database table with columns (fields) A, B, C, and D, and identify which (one or more) of the following choices cannot possibly be a functional dependency, based on the data shown in the following table.  (Recall that the notation AB means columns A and B taken together as one unit.)

|A  |	B |	C |	D |
|---|---|---|---|
|  1| 15|	 2|  9|
|  3|  5|  7|  9|
| 77|  6| 77| 13|
|140|	 5|  1| 14|


a)	A -> B  
b)	C -> A  
c)	AB -> D  
d)	B -> D  
e)	C -> D

>  
>  _Your answer goes here._ 
> 
