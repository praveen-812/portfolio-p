Personal Portfolio Image Assets Guide
====================================

Folder structure:
- public/images/profile.png                  -> Your active profile photograph
- public/images/projects/                    -> Add your project screenshots here (e.g. talara.png, taskflow.png)
- public/images/certificates/                -> Your certificate images:
    * ibm-certificate.jpeg                   -> IBM Skills Network (HTML, CSS, JavaScript)
    * sla-startup-empire.jpeg                -> SLA Institute (Startup Empire 2nd Place)
    * sla-certificate-2.jpg (add yours here) -> Your second SLA Institute certificate

To activate new project screenshots or your second SLA certificate:
1. Place the image file in the appropriate folder above.
2. Open `src/data/portfolioData.js` and update the `image` field from `null` to `'/images/...'`.
