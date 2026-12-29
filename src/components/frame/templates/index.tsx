import basic from './basic'

const buildTemplate = (dependency, tokenData, projectScript) => {
  tokenData = `let tokenData = ${JSON.stringify(tokenData)}`
  // some scripts load images from ipfs.io, which rate limits heavily
  projectScript = projectScript.replaceAll('https://ipfs.io/ipfs/', 'https://gateway.pinata.cloud/ipfs/')
  switch (dependency) {
    case "p5js":
      return basic(tokenData, projectScript, { dependencyUrl: "https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.0.0/p5.min.js" })
    case "threejs":
      return basic(tokenData, projectScript, { dependencyUrl: "https://cdnjs.cloudflare.com/ajax/libs/three.js/r124/three.min.js" })
    case "paperjs":
      return basic(tokenData, projectScript, { dependencyUrl: "https://cdnjs.cloudflare.com/ajax/libs/paper.js/0.12.15/paper-full.min.js" })
    case "processing":
      return basic(tokenData, projectScript, { dependencyUrl: "https://cdnjs.cloudflare.com/ajax/libs/processing.js/1.4.6/processing.min.js", processing: true })
    case "regl":
      return basic(tokenData, projectScript, { dependencyUrl: "https://cdnjs.cloudflare.com/ajax/libs/regl/2.1.0/regl.min.js" })
    case "tonejs":
      return basic(tokenData, projectScript, { dependencyUrl: "https://cdnjs.cloudflare.com/ajax/libs/tone/14.8.15/Tone.js", canvas: true })
    case "a-frame":
      return basic(tokenData, projectScript, { dependencyUrl: "https://cdnjs.cloudflare.com/ajax/libs/aframe/1.2.0/aframe.min.js", canvas: true })
    case "babylonjs":
      return basic(tokenData, projectScript, { dependencyUrl: "https://cdnjs.cloudflare.com/ajax/libs/babylonjs/5.0.0/babylon.js", canvas: "babylon-canvas" })
    case "zdog":
      return basic(tokenData, projectScript, { dependencyUrl: "https://unpkg.com/zdog@1/dist/zdog.dist.min.js" })
    default:
      // js, svg, vox, megavox,
      return basic(tokenData, projectScript, {})
  }
}

export default buildTemplate
