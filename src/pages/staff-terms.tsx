import * as React from "react";
import Head from "next/head";
import { Box, Typography, Container } from "@mui/material";
import PageContainer from "@/components/PageContainer";
import PrivateViews from "@/modules/PrivateViews";
import { useAdminStore } from "@/services/store/adminStore/AdminStoreContext";

const TermsPage = () => {
  const companyName = useAdminStore().company?.name;
  return (
    <PrivateViews>
      <Head>
        <meta
          name='robots'
          content='nofollow, noindex, noimageindex, noarchive, nosnippet'
        />
        <link rel='icon' href='/favicon.ico' />
      </Head>
      <PageContainer margin='6rem'>
        <Box
          display='flex'
          justifyContent='center'
          alignItems='flex-start'
          sx={{ mt: "2rem" }}
        >
          <Typography variant='h4' sx={{ mr: "0.8rem" }}>
            Staff Terms
          </Typography>
        </Box>
        <Container
          maxWidth='lg'
          style={{
            maxWidth: "80rem",
            fontSize: "1.2rem",
            //maxHeight: 'calc(100vh - 10rem)',
            overflowY: "auto",
            paddingBottom: "2rem",
          }}
        >
          <p>
            <strong>
              WhatsApp Workplace Communication Terms of Service &amp; Privacy
              Policy
            </strong>
          </p>
          <p>
            <strong>Introduction</strong>
          </p>
          <p>
            This document outlines the terms and conditions for using WhatsApp
            as a communication tool between the BetterClockin User / Manager and
            its BetterClockin User / Staff. By providing your phone number and
            agreeing to communicate via WhatsApp, you acknowledge that you have
            read, understood, and agree to be bound by these terms.
          </p>
          <p>
            <strong>1. Consent to Communication</strong>
            <br />
            By providing your phone number and agreeing to these terms, you:
            <br />
            Explicitly consent to receive WhatsApp messages and/or calls from
            BetterClockin User / Staff Manager and its BetterClockin User /
            Staff representatives regarding employment, hiring processes, or
            work-related matters.
            <br />
            Acknowledge that your phone number will be stored in the
            BetterClockin Users contact database for business communication
            purposes.
            <br />
            Understand that WhatsApp is a third-party application governed by
            its own Terms of Service and Privacy Policy.
          </p>
          <p>
            <strong>2. Data Privacy &amp; Protection</strong>
            <br />
            BetterClockin User is committed to protecting your personal
            information:
            <br />
            We will only collect and use your phone number and message content
            for legitimate business purposes related to your employment or
            application.
            <br />
            Your conversations with company representatives will be treated as
            confidential business communications.
            <br />
            We will not share your contact information or message content with
            unauthorized third parties.
            <br />
            Message histories may be retained as part of your staff
            communication record for a period of up to 36 months after the
            conclusion of any communication.
            <br />
            You acknowledge that WhatsApp uses end-to-end encryption but that
            company representatives may save or store conversation contents on
            company systems for business purposes.
          </p>
          <p>
            <strong>3. Acceptable Use Guidelines</strong>
            <br />
            When communicating via WhatsApp with {companyName} representatives:
            <br />
            Communications should be professional and work-appropriate at all
            times.
            <br />
            Do not share confidential company information, trade secrets, or
            sensitive personal data.
            <br />
            Do not share personal financial information, complete identification
            numbers, or other sensitive identifiers.
            <br />
            Do not use WhatsApp for sharing medical information unless
            specifically authorized.
            <br />
            Refrain from posting or sharing content that could be considered
            inappropriate, discriminatory, harassing, or offensive.
          </p>
          <p>
            <strong>4. Opt-Out Rights</strong>
            <br />
            You have the right to: Request the deletion of your contact
            information from company WhatsApp groups or contacts at any time.
            <br />
            Opt out of WhatsApp communications by notifying your BetterClockin
            User / Manager.
            <br />
            Request alternative communication methods if you do not wish to use
            WhatsApp.
          </p>
          <p>
            <strong>5. BetterClockin User / Manager - WhatsApp Groups</strong>
            <br />
            If you are added to BetterClockin User / Manager WhatsApp groups:
            <br />
            Your phone number will be visible to all other group members.
            <br />
            Group membership will be limited to relevant company personnel.
            <br />
            Group communications should be limited to work-related matters.
            <br />
            Upon termination of employment or conclusion of the hiring process,
            you will be removed from company groups.
          </p>
          <p>
            <strong>6. Limitation of Liability</strong>
            <br />
            BetterClockin User / Manager: Is not responsible for any technical
            issues, service interruptions, or data breaches that may occur
            within the WhatsApp platform.
            <br />
            Cannot guarantee the continuous availability of WhatsApp services.
            <br />
            Is not liable for any damages or losses resulting from your use of
            WhatsApp for company communications.
          </p>
          <p>
            <strong>7. Changes to These Terms</strong>
            <br />
            BetterClockin User / Manager reserves the right to modify these
            terms at any time. Continued use of WhatsApp for company
            communications after such changes constitutes acceptance of the
            updated terms.
          </p>
          <p>
            <strong>8. Contact Information</strong>
            <br />
            If you have questions or concerns about these terms or our use of
            WhatsApp for workplace communications, please contact your
            BetterClockin User / Manager.
          </p>
          <p>
            <strong>9. Acknowledgment</strong>
            <br />
            <br />
            By RESPONDING to this Whatsapp Message, you acknowledge that you
            have read, understood, and agree to the terms outlined here.
            <br />
            <br />
          </p>
        </Container>
      </PageContainer>
    </PrivateViews>
  );
};

export default TermsPage;
