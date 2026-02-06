import { RevoGrid } from "@revolist/react-datagrid";
import { useMemo, useState } from "react";

import { InfinityScrollPlugin } from "@idrolab/revogrid-pro";

function Grid() {
  const [loading, setLoading] = useState(false);
  const columns = useMemo(
    () => [
      {
        name: "🆔",
        prop: "id",
      },
      {
        name: "Title",
        prop: "title",
        size: 350,
      },
      {
        name: "Post",
        prop: "body",
        size: 750,
      },
    ],
    [],
  );

  const additionalData = {
    infinityScroll: {
      chunkSize: 50,
      bufferSize: 100,
      preloadThreshold: 0.8,
      total: 100,
      loadData: async (skip, limit, order, filter) => {
        setLoading(true);
        try {
          const url = `https://jsonplaceholder.typicode.com/posts`;
          const response = await fetch(url);
          const list = await response.json();
          return list;
        } catch (e) {
          console.error(e);
        } finally {
          setLoading(false);
        }
      },
    },
  };

  return (
    <>
      {loading && <div>Loading...</div>}
      <RevoGrid
        columns={columns}
        additionalData={useMemo(()=> additionalData,[])}
        plugins={[InfinityScrollPlugin]}
      />
    </>
  );
}

export default Grid;
