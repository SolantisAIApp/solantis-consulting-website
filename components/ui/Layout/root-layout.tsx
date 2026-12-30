export const RootLayout: React.FC<{
  header: React.ReactNode;
  footer: React.ReactNode;
  children: React.ReactNode;
}> = ({ header, children, footer }) => {
  return (
    <div className='flex min-h-dvh flex-col'>
      {header}
      <div className='grow overflow-x-clip'>{children}</div>
      {footer}
    </div>
  );
};
