import { useSearchParams } from "react-router-dom";
import { AttachmentsList, MainCompletion, useNotesAndAttachments } from "./notesCommon";
import { ReactMarkdown } from "react-markdown/lib/react-markdown";
import remarkGfm from "remark-gfm";
import PageTitle from "../../../util/PageTitle";

export default function TwoTCCNotes() {
    const [params, ] = useSearchParams();
    const {error, notes, attachmentKeys, completion} = useNotesAndAttachments({
        challenge: '2tcc', params
    });

    if (error) {
        return <>
            <PageTitle>{`Error retrieving completion notes: ${error}`}</PageTitle>
            <p><a href='/2tcc'>Back to 2TCCs</a></p>
        </>; 
    } else if (notes === null) {
        return <></>;
    }

    return <>
        <PageTitle>Notes for {params.get('tower1')} and {params.get('tower2')} 2TC</PageTitle>
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{notes || 'No notes for this completion'}</ReactMarkdown>
        <h2>Completion</h2>
        <MainCompletion completion={completion} />
        <h2>Attachments</h2>
        <AttachmentsList attachmentKeys={attachmentKeys} />
        <p><a href='/2tcc'>Back to 2TCCs</a></p>
    </>;
}