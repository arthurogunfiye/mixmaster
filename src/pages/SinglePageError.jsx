import { useRouteError } from 'react-router-dom';

const SinglePageError = () => {
  const error = useRouteError();
  console.error(error);
  return (
    <div>
      <h1 style={{ marginBottom: '1rem' }}>Something Went Wrong!</h1>
      <h2>{error.message}</h2>
    </div>
  );
};

export default SinglePageError;
