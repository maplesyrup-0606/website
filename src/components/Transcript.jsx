const TRANSCRIPT_PDF = '/documents/unofficial-transcript.pdf'

export default function Transcript() {
  return (
    <object
      data={TRANSCRIPT_PDF}
      type="application/pdf"
      style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', border: 0 }}
    >
      <p style={{ padding: '1rem' }}>
        Your browser can't display PDFs inline. <a href={TRANSCRIPT_PDF}>Download the transcript</a>.
      </p>
    </object>
  )
}
