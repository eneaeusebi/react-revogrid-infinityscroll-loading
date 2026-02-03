# Revogrid - infinity scroll loading state

## Quick start
requirements: access to @revolist:registry=https://npm.rv-grid.com

```sh
npm install
npm run start
```

## issues
InfinityScroll: list after a loading rerender (setLoading state) vanishes
https://pro.rv-grid.com/guides/infinity-scroll#example-with-loading-state


### consequences
without setting loading state works as expected. 
Calling a re-render in the finally section, the grid content disappear


