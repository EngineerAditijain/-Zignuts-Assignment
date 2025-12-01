// Pagination.tsx
import { Pagination as MuiPagination } from "@mui/material";

interface Props {
    total: number;
    page: number;
    onChange: (value: number) => void;
}

export default function Pagination({ total, page, onChange }: Props) {
    return (
        <div style={{ display: "flex", justifyContent: "center", marginTop: "2.5rem" }}>
            <MuiPagination count={total} page={page} onChange={(_, value) => onChange(value)} color="primary" />
        </div>
    );
}
