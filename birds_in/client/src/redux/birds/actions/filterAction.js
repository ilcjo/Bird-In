import axios from "axios";
import { stringParameter } from "../slices/FilterSlice";
import { howMuch, returnFilters, searchBarResult } from "../slices/InfoSlice";
import { setNoMoreResults } from "../slices/FilterSlice";
import { createParams } from "../../../components/utils/convertId";

export const exportBirds = (selectedOptions) => {
    return async () => {
        try {

            // const queryParams = createParams(selectedOptions);


            const url = `/aves/filtros/exportar?${selectedOptions}`;

            console.log('3. URL de exportación:', url);

            const response = await axios.get(url);

            return response.data;

        } catch (error) {
            console.error('Error obteniendo aves para PDF:', error);
            throw error;
        }
    };
};

export const sendParameter = (selectedOptions) => {
    // console.log(selectedOptions, 'soy param que llegan aves')
    return async (dispatch) => {
        try {
            const queryParams = createParams(selectedOptions)
            // console.log(queryParams, 'soy query params')
            const response = await axios.get(`/aves/filtros?${queryParams}`);
            const data = response.data.avesFiltradas;
            const result = response.data.isLastPage
            const total = response.data.totalResultsCount
            dispatch(stringParameter(queryParams))
            dispatch(returnFilters(data))
            dispatch(setNoMoreResults(result));
            dispatch(howMuch(total));
            return data.length;

        } catch (error) {
            console.log('error enviando datos:', error);
        }
    };
};

export const sendParameterSalto = (selectedOptions) => {
    // console.log(selectedOptions, 'soy param que llegan aves')
    return async (dispatch) => {
        try {
            const queryParams = createParams(selectedOptions)
            // console.log(queryParams, 'soy query params')
            const response = await axios.get(`/aves/filtros?${queryParams}`);
            const data = response.data.avesFiltradas;
            const result = response.data.isLastPage
            const total = response.data.totalResultsCount
            // dispatch(stringParameter(queryParams))
            dispatch(returnFilters(data))
            dispatch(setNoMoreResults(result));
            dispatch(howMuch(total));
            return data.length;

        } catch (error) {
            console.log('error enviando datos:', error);
        }
    };
};

export const backInfo = (params) => {
    // console.log(params)
    return async (dispatch) => {
        try {
            const response = await axios.get(`/aves/filtros?${params}`);
            const data = response.data.avesFiltradas;
            const total = response.data.totalResultsCount
            dispatch(returnFilters(data))
            dispatch(howMuch(total));
        } catch (error) {
            console.log('error enviando datos:', error);
        }
    };
};

export const searchBar = (name) => {
    return async (dispatch) => {
      try {
        const response = await axios(`aves/filtros?nombreIngles=${name}`)
        const result = response.data
        dispatch(searchBarResult(result))
      } catch (error) {
        console.log('error enviando datos:', error)
      }
    }
  };
