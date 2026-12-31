---
title: Secure API credential transmission
summary: How-to article on sending API credentials over SFTP, with steps for partners and conditional content for employees.
featured: true
draft: false
document_type:
  - How-to
audience:
  - Internal staff
  - Partners
year: 2023
problem_solved: For certain integrations, partners had to send us credentials and didn't always have their own secure way to do it. Staff needed to know which ways of receiving credentials were acceptable, and how to give partners access to the secure option to support and align with our compliance requirements.
constraints:
what_to_notice: One page contains relevant content for both target audiences. Partners get steps they can follow on their own, and the employee blocks hold only what staff need to know or do.
related_case_study:
pdf:
---

## Summary

You may need to send *[Company 2]* your API credentials for integration purposes. If you don't have your own secure method of transmitting these API credentials, you can connect to *[Company 2]*'s Secure File Transfer Protocol session to send your credentials safely.

## Good to know

- SFTP stands for Secure File Transfer Protocol.
- Your IT department may block port 22 in the steps below. You'll need to work with your IT department to unblock port 22 or otherwise work around this to send your credentials.
- If you have a password sharing program, you can use that to send us credentials instead of the SFTP process below.
- FTP sharing allows for sharing of any file type, not just API credentials.

> [!variant-employee] Employee
> - Some customers may have password sharing programs (like *[password manager]*) that they can use to send us credentials. You can accept these credentials without using SFTP.
> - *[Compliance requirement and when it applies.]* *[Alternative for customers who can't use SFTP.]*

## How to

> [!variant-employee] Employee
> ### Share *[Company 2]*'s SFTP credentials with the partner
>
> You'll share *[Company 2]*'s SFTP credentials with the partner via *[password manager]*. The partner doesn't need to have a *[password manager]* account; they'll receive instructions on how to create their free account to access the shared credentials.
>
> 1. In *[password manager]*, open the *[shared folder]* folder > *[entry name]* entry.
> 2. Select **Options** > **Sharing**.
>
>     ![The entry's Options menu, with Sharing highlighted.](images/share-sftp-credentials-01-sharing-menu.png)
>
> 3. Enter the email address of the partner you want to share the API SFTP credentials with.
> 4. Click **Add**.
>
>     ![The Add People tab, with the email address field and Add highlighted.](images/share-sftp-credentials-02-add-people.png)
>
> 5. Share this page with the partner for the detailed steps they'll need to take to send their credentials.

To securely send us your API credentials over SFTP, you'll need to:

- Download an SFTP application, such as FileZilla
- Send your API credentials to *[Company 2]*

### Download FileZilla

To send your API credentials to *[Company 2]*, download an FTP/SFTP application, such as [FileZilla](https://filezilla-project.org/download.php?type=client). FileZilla is a free and open-source tool.

Select the appropriate download option for your computer's operating system.

![The FileZilla Client download page.](images/send-api-credentials-01-download-filezilla.png)

### Send your API credentials to *[Company 2]*

Connect to *[Company 2]*'s secure file transfer protocol server through FileZilla or another SFTP manager. The steps below use FileZilla.

1. Open FileZilla and enter the following information in their respective fields:
    1. **Host**: *[SFTP server address]*
    2. **Username**: (see the shared *[password manager]* entry for *[entry name]* for the username)
    3. **Password**: (see the shared *[password manager]* entry for *[entry name]* for the password)
    4. **Port**: 22

    ![The FileZilla connection bar, with the Host, Username, Password, and Port fields highlighted.](images/send-api-credentials-02-connection-fields.png)

2. Click **Quickconnect** to connect to the secure server.

    ![The FileZilla connection bar, with Quickconnect highlighted.](images/send-api-credentials-03-quickconnect.png)

3. You'll receive an "Unknown host key" message. Select **Always trust this host, add this key to the cache**.
   > [!warning]
   > Compare the fingerprint with the one in the shared _[password manager]_ entry. If they don't match, stop and contact us.
4. Click **OK** to close the prompt.

    ![The Unknown host key message, with the Always trust this host checkbox and OK highlighted.](images/send-api-credentials-04-unknown-host-key.png)

5. Drag and drop your credential files into the lower right section.

    ![The FileZilla window, with the empty remote folder in the lower right highlighted.](images/send-api-credentials-05-drop-files.png)

6. When your files have finished transferring, the status changes to Done. You can close FileZilla to disconnect the secure file transfer session.
7. Email *[contact name]* (*[contact email]*) that you have finished transmitting your API credentials.
