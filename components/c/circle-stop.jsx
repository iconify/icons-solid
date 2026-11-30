import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/q/q-mhogb-d.css';
import '../../css/q/qandjib3w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="q-mhogb-d"/><path transform="matrix(.5 0 0 .5 6 6)" class="qandjib3w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:circle-stop"} {...others} />);
}

export default Component;
