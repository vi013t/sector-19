import report01 from "../documents/01.md?raw";

export type ReportDocument = {
	pages: string[];
	title: string;
};

function parseReport(report: string): ReportDocument {
	const linesPerPage = 23;
	const charactersPerLine = 46;

	const sections = report.split("\n---\n");

	const metadata: Record<string, unknown> = {};
	let match;
	let regex = /^(.+): (.+)$/gm;
	while ((match = regex.exec(sections[0]))) {
		metadata[match[1]] = match[2];
	}
	if (typeof metadata.title !== "string") {
		console.error(`Report is missing title (${JSON.stringify(metadata)}): ${sections[0]}`);
	}

	const tab = "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;";
	const pages: string[] = [tab];
	let lineNumber = 0;
	sections[1].match(new RegExp(`[\\s\\S]{1,${charactersPerLine}}`, "gm"))!.forEach((line) => {
		pages[pages.length - 1] += `${line.replaceAll(/--/g, "&mdash;").replaceAll(/(\r?\n)+/g, `<br/>${tab}`)}`;
		lineNumber++;
		if (lineNumber > linesPerPage) {
			pages.push("");
			lineNumber = 0;
		}
	});

	return {
		pages,
		title: (metadata.title as string) ?? "",
	};
}

export const reports = [report01].map(parseReport);
