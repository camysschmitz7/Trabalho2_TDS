import { useEffect, useState } from "react";

function useApi(url) {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(json => setData(json))
      .catch(err => console.error("Erro na API:", err));
  }, [url]);

  return data;
}

export default useApi;
