import { useLayoutEffect } from 'react'
import { useAppDispatch } from "@/app/hooks/useRedux.ts";
import { setHeaderContent } from '../store/root/headerSlice';
import { HeaderSliceType } from '../store/root/root.type';

export function useHeaderContent({ title, breadcrumbs }: HeaderSliceType) {
    const dispatch = useAppDispatch()
    useLayoutEffect(() => {
        dispatch(setHeaderContent({ title, breadcrumbs }));
    }, [title, breadcrumbs, dispatch]);
}