import {
  Body,
  Button,
  Container,
  Font,
  Head,
  Html,
  Img,
  Link,
  Preview,
  Section,
  Tailwind,
  Text,
} from '@react-email/components'

interface VerifyEmailProps {
  userFirstname: string
  url: string
}

export function VerifyEmail({ userFirstname, url }: VerifyEmailProps) {
  return (
    <Html>
      <Head />
      <Font
        fontFamily="Roboto"
        fallbackFontFamily="Verdana"
        webFont={{
          url: 'https://fonts.gstatic.com/s/roboto/v27/KFOmCnqEu92Fr1Mu4mxKKTU1Kg.woff2',
          format: 'woff2',
        }}
        fontWeight={400}
        fontStyle="normal"
      />
      <Tailwind config={{}}>
        <Body className="bg-white">
          <Preview>Verify your email to activate your account.</Preview>
          <Container className="mx-auto py-5 pb-12">
            <Img
              src="https://ik.imagekit.io/d2nnw1txo/image.png"
              width="170"
              alt="workdeck_logo"
              className="mx-auto"
            />
            <Text className="text-[16px] leading-[26px]">
              Hi
              {' '}
              {userFirstname}
              ,
            </Text>
            <Text className="text-[16px] leading-[26px]">
              Welcome to workdeck.
            </Text>
            <Text className="text-[16px]">
              Please verify your email address to activate your account and
              start using all features.
            </Text>
            <Section className="text-center">
              <Button
                className="bg-[#000] rounded-[3px] text-white text-[16px] no-underline text-center block p-3"
                href={url}
              >
                Verify email
              </Button>
            </Section>
            <Section>
              <Text className="text-[16px]">
                If the button doesn’t work, copy and paste this link into your
                browser:
              </Text>
              <Link href={url}>{url}</Link>
            </Section>
            <Text className="text-[16px] leading-[26px]">
              Best,
              <br />
              Workdeck team
            </Text>
            {/* <Hr className="border-[#cccccc] my-5" />
            <Text className="text-[#8898aa] text-[12px]">
              470 Noor Ave STE B #1148, South San Francisco, CA 94080
            </Text> */}
          </Container>
        </Body>
      </Tailwind>
    </Html>
  )
}

VerifyEmail.PreviewProps = {
  userFirstname: 'Aditya',
  url: 'https://ik.imagekit.io/d2nnw1txo/image.png?tr=e-removedotbg',
} as VerifyEmailProps

export default VerifyEmail
