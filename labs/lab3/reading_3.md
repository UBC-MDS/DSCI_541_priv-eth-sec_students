## Readings for Lab 3

### Credit-scoring algorithms, though correct, may be discriminatory

[*CACM*, March 2016, p. 21]:
“If a policy or procedure can be shown to have a disproportionately negative impact on people in a protected class or group, it will be considered discriminatory.”  


Regarding possible discrimination, even if “race” or “gender” were to be pulled out of the list of attributes in a dataset, correlated attributes could remain, and continue to discriminate.  For example, a certain neighbourhood may be primarily [white, black, Asian, high-crime, low-crime, low-income, etc.] …

[Schneier, "Data and Goliath", pp. 109-111]

- Redlining:  “Banks would not approve mortgages in minority neighborhoods—they would draw a red line on their maps delineating those zones. … redlining is the practice of denying or charging more for services by using neighborhood as a proxy for race—and it’s much easier to do on the Internet.”

- Weblining:  “The [Wells Fargo bank “community calculator”] collected the current ZIP code of the potential customers and sent them to neighborhoods based on the predominant race of that ZIP code.  The site referred white residents to white neighborhoods, and black residents to black neighborhoods.”

- “Many sites estimate your income level, and show you different pages based on that.  It’s not that you can’t see certain airfares or hotel rooms, it’s just that they’re ordered so that the ones the site wants to show you are easier to see and click on.”

- “People are also judged by their social networks.  Lenddo is a Philippine company that assesses people’s credit risk by looking at the creditworthiness of the people they interact with frequently on Facebook.”


[CNN Money, 2016-09-06, "Math is racist: How data is driving inequality"]:
- "In a new book, "Weapons of Math Destruction," Cathy O'Neil details all the ways that math is essentially being used for evil (my word, not hers).

- "From targeted advertising and insurance to education and policing, O'Neil looks at how algorithms and big data are targeting the poor, reinforcing racism and amplifying inequality.  These "WMDs," as she calls them, have three key features: They are opaque, scalable and unfair.

- "Denied a job because of a personality test? Too bad -- the algorithm said you wouldn't be a good fit. Charged a higher rate for a loan? Well, people in your zip code tend to be riskier borrowers. Received a harsher prison sentence? Here's the thing: Your friends and family have criminal records too, so you're likely to be a repeat offender.

- "The models O'Neil writes about all use proxies for what they're actually trying to measure. The police analyze zip codes to deploy officers, employers use credit scores to gauge responsibility, payday lenders assess grammar to determine credit worthiness. But zip codes are also a stand-in for race, credit scores for wealth, and poor grammar for immigrants."


### Data and Its Intended Purpose: The OkCupid Data Breach  

- [OKCupid Case (read the article)](https://www.wired.com/2016/05/okcupid-study-reveals-perils-big-data-science/)



### The intersection of computation and law: making judicial decisions based on algorithms

No readings, but here are some things to think about before the lab:

Can algorithmic justice replace current law?  Would algorithms be in a better position to determine "fairness" when resolving disputes or making judical decisions?

Algorithms may need to take into account:  emotional impact, social media opinion, societial impact (looking out into the future), monetary costs, negative political fall-out, demographic differences, family background, etc. before making a decision in a controversial or difficult legal case.  Note that some of these are subjective.  Can they be quantified?  What about precedents?

Possible Case Studies (or at least things to think about) Related to Social Justice:
- Denton’s and their venture with the University of Toronto to be a super-intelligent lawyer using evidence-based reasoning and artificial intelligence (AI) as a tool.
    >  Lawyers spend years in school learning how to sift through millions of cases looking for the exact language that will help their clients win. What if a computer could do it for them?
    [Daniel Fisher for Forbes](https://www.forbes.com/sites/danielfisher/2017/02/24/college-students-use-ai-to-build-legal-research-firm)
- IBM’s Watson program: tough to predict its output because it’s a "black box" or neural network model (i.e., the authors of Watson don’t know what it will predict)
    - UBC AI Professor Alan Mackworth notes that a log or trace can explain AI reasoning, and argues that AI judges will likely be far superior to humans because of the rational use of all evidence and not just a biased subset.
    [Nanette Byrnes for MIT Technology Review](https://www.technologyreview.com/s/601775/why-we-should-expect-algorithms-to-be-biased/)
