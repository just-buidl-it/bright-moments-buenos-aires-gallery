import { ART_READY } from '../../../config/artReady';

const notifyWhenReady = `
  window.addEventListener('load', () => {
    const check = () => {
      if (document.getElementById('p5_loading')) setTimeout(check, 100);
      else requestAnimationFrame(() => parent.postMessage('${ART_READY}', '*'));
    };
    setTimeout(check);
  });`

const basic = (data: string, script: string, config: { dependencyUrl?: string, processing?: boolean, canvas?: boolean | string }) => {
  let template = `<html>
  <head>
    <script>${data}</script>
    <script>${notifyWhenReady}</script>
    ${config.dependencyUrl ? `<script src="${config.dependencyUrl}"></script>` : ''}
    <meta charset="utf-8">
    <style type="text/css">
      body {
        margin: 0;
        padding: 0;
      }
      canvas {
        padding: 0;
        margin: auto;
        display: block;
        position: absolute;
        top: 0;
        bottom: 0;
        left: 0;
        right: 0;
      }
    </style>
  </head>
  <body style="cursor: none;pointer-events: none;">
  ${config.canvas ? `<canvas ${typeof config.canvas === 'string' && `id=${config.canvas}`}></canvas>` : ''}
  </body>
  <script ${config.processing ? 'type="application/processing"' : ''}>${script}</script>
</html>`
  return template
}

export default basic
