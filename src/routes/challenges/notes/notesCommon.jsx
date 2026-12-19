import { useState, useEffect } from "react";
import ImageOrVideo from "../../../util/ImageOrVideo";
import { imageObjectRegex } from "../../../util/imageObjectRegex";

export function useNotesAndAttachments({ challenge, params }) {
    const [error, setError] = useState(null);
    const [notes, setNotes] = useState(null);
    const [completion, setCompletion] = useState(null);
    const [attachmentKeys, setAttachmentKeys] = useState(null);
    useEffect(() => {
        fetch(`/fetch-${challenge}-notes?` + params)
        .then(async (response) => {
            let json = await response.json();
            if ('error' in json) {
                throw new Error(json.error);
            }
            setNotes(json.notes);
            let getFilekeyResult = await (await fetch(`/fetch-${challenge}?` + params)).json();
            if ('error' in getFilekeyResult) {
                throw new Error(getFilekeyResult.error);
            } else if (getFilekeyResult.results.length === 0) {
                throw new Error('Could not find completion');
            }
            const result = getFilekeyResult.results[0];
            setCompletion(result);
            setAttachmentKeys(
                (await (await fetch('/list-attachments?' + new URLSearchParams([['key', result.filekey]]))).json()).files
                );
        })
        .catch(e => {
            setError(e.message);
        });
    }, [challenge, params]);

    return {notes, error, attachmentKeys, completion};
}

// Shows the completion's main proof: an embedded image/video if it is hosted on
// media.btd6index.win, otherwise a link to the external proof (e.g. YouTube).
export function MainCompletion({completion}) {
    if (!completion) {
        return null;
    }
    const link = completion.link || `https://media.btd6index.win/${completion.filekey}`;
    const openLink = <a href={link} target="_blank" rel="noopener noreferrer">{
        completion.link && !imageObjectRegex.test(completion.link) ? link : 'Open in new tab'
    }</a>;
    if (!completion.link || imageObjectRegex.test(completion.link)) {
        return <>
            <div><ImageOrVideo url={link} alt="Completion proof" className={'attachment'} /></div>
            <p>{openLink}</p>
        </>;
    }
    return <p>{openLink}</p>;
}

export function AttachmentsList({attachmentKeys}) {
    return attachmentKeys?.length ? attachmentKeys.map(key => {
            const link = `https://media.btd6index.win/${key}`;
            return <ImageOrVideo key={key} url={link} className={'attachment'} />;
        }) : <p>No attachments</p>;
}
