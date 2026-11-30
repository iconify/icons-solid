import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/q/q-mhogb-d.css';
import '../../css/f/fsiqy9b9x.css';
import '../../css/n/nyrltf_0s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="q-mhogb-d"/><path transform="matrix(.63 0 0 .63 4.44 4.44)" class="fsiqy9b9x"/><path transform="matrix(.63 0 0 .63 4.44 4.44)" class="nyrltf_0s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:circle-yuan"} {...others} />);
}

export default Component;
