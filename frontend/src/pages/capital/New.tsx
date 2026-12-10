import { useLocation } from "react-router-dom";
import { useCreateCapital } from "../../api/capital/useCreateCapital";
import {
	CapitalForm,
	type CapitalFormInitial,
} from "../../components/CapitalForm";

export function CapitalNew() {
	const location = useLocation();
	const { create, loading, error, clearError } = useCreateCapital();
	const initial: CapitalFormInitial | undefined = location.state?.initial;

	return (
		<CapitalForm
			title={initial ? "Duplicar item de capital" : "Novo item de capital"}
			formDescription={
				initial
					? "Os dados foram copiados. Informe um novo número patrimonial."
					: undefined
			}
			initial={initial}
			clearOnSuccess
			submitLabel="Cadastrar item"
			loading={loading}
			error={error}
			onClearError={clearError}
			onSubmit={async (input) => {
				const result = await create(input);
				return result.status === "created" ? { status: "ok" } : { status: "error" };
			}}
		/>
	);
}
