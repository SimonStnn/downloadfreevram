import VramOrder from "@/components/VramOrder";

export default function Home() {
  return (
    <>
      <main>
        <VramOrder />

        <section className="questions">
          <h2>Reasonable questions</h2>
          <dl>
            <div>
              <dt>Does this really work?</dt>
              <dd>On one kind of computer, yes. Ryzen AI chips with RDNA 3.5 graphics share system RAM with the GPU, and Linux lets you raise the limit. Everyone else gets an error message, also free.</dd>
            </div>
            <div>
              <dt>So where does the VRAM come from?</dt>
              <dd>From your own RAM. It was in the computer the whole time. We only take credit for it.</dd>
            </div>
            <div>
              <dt>Do you collect anything?</dt>
              <dd>No. The page guesses your GPU inside your browser and sends nothing anywhere. There are no files to download, so be suspicious of any site that offers you one.</dd>
            </div>
          </dl>
        </section>
      </main>

      <footer>
        <p>
          This is a parody, inspired by <a href="https://download-free-ram.com/" rel="noopener">download-free-ram.com</a> by Eduard Ilin. Not affiliated with that site, or with AMD, NVIDIA, Intel, Apple or Microsoft. <a href="https://github.com/SimonStnn/downloadfreevram" rel="noopener">Source on GitHub</a>
        </p>
        <p>
          Made by Simon Stijnen and contributors. Code under the <a href="https://github.com/SimonStnn/downloadfreevram/blob/main/LICENSE" rel="noopener">MIT License</a>.
        </p>
        <div className="fingers" aria-hidden="true" />
      </footer>
    </>
  );
}
