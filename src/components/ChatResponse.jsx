import React from "react";

const ChatResponse = ({ response }) => {
    if (!response) {
        return null;
    }

    const { candidates, usageMetadata } = response;

    return (
        <div className="container my-4">
            <h3>Response</h3>
            {candidates.map((candidate, index) => (
                <div className="card mb-3" key={index}>
                    <div className="card-body">
                        <h5 className="card-title">Candidate {index + 1}</h5>
                        <p className="card-text">{candidate.content.parts[0].text}</p>

                        <h6>Citations:</h6>
                        <ul>
                            {candidate?.citationMetadata?.citationSources?.map((Source, idx) => (
                                <li key={idx}>
                                    <a href={Source.url} target="_blank" rel="noopener noreferrer">
                                        {Source.url}
                                    </a>{" "}
                                    (Indexes: {Source.startIndex}-{Source.endIndex})
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            ))}

            <h4>Usage Metadata</h4>
            <p>Prompt Tokens: {usageMetadata.promptTokenCount}</p>
            <p>Response Tokens: {usageMetadata.candidatesTokenCount}</p>
            <p>Total Tokens: {usageMetadata.totalTokenCount}</p>
        </div>
    );
};

export default ChatResponse;
