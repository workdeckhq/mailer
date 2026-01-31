import {
  Body,
  Button,
  Container,
  Font,
  Head,
  Html,
  Img,
  Preview,
  Section,
  Tailwind,
  Text,
} from '@react-email/components'

interface ResetPasswordProps {
  name: string
  url: string
}

export default function ResetPassword({ name, url }: ResetPasswordProps) {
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
          <Preview>Reset your password using this secure link.</Preview>
          <Container className="mx-auto py-5 pb-12">
            <Img
              src="https://ik.imagekit.io/d2nnw1txo/image.png"
              width="170"
              alt="workdeck_logo"
              className="mx-auto"
            />
            <Text className="text-[16px] leading-[26px]">
              Hi
              {` ${name}`}
            </Text>
            <Text className="text-[16px]">
              We've received a request to reset your password.
            </Text>
            <Text className="text-[16px]">
              If you did't make the request, just ignore this message.
              Otherwise, you can reset your password.
            </Text>
            <Section className="text-center">
              <Button
                className="bg-[#000] rounded-[3px] text-white text-[16px] no-underline text-center block p-3"
                href={url}
              >
                Reset password
              </Button>
            </Section>
            <Text className="text-[16px] leading-[26px]">
              Best,
              <br />
              Workdeck team
            </Text>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  )
}

ResetPassword.PreviewProps = {
  name: 'Aditya',
  url: 'https://ik.imagekit.io/d2nnw1txo/image.png?tr=e-removedotbg',
} as ResetPasswordProps
