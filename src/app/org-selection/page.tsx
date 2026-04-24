import { OrganizationList } from "@clerk/nextjs";

const page = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <OrganizationList
        hidePersonal
        afterCreateOrganizationUrl={"/"}
        afterSelectOrganizationUrl={"/"}
        appearance={{
          elements: {
            rootBox: "mx-auto",
            card: "shadow-none border-none",
          },
        }}
      />
    </div>
  );
};

export default page;
