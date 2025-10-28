import { Box } from "@mantine/core";
import { Header } from "@/components/Header";

type FrontLayoutProps = {
  children: React.ReactNode;
};

const FrontLayout = ({ children }: FrontLayoutProps) => {
  return (
    <>
      <Header />
      <Box
        component="main"
        style={{ height: "100dvh", paddingTop: "var(--header-height)" }}
      >
        {children}
      </Box>
    </>
  );
};

export default FrontLayout;
