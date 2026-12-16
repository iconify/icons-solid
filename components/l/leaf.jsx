import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/m/mv2ksxb6o.css';
import '../../css/k/kwm5msamb.css';
import '../../css/k/knf2rz6_c.css';
import '../../css/s/ssf6frfop.css';
import '../../css/t/tajgmr-xf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="mv2ksxb6o"/><path class="kwm5msamb wm-shine"/><path class="knf2rz6_c wm-k"/><path class="ssf6frfop wm-a"/><path class="tajgmr-xf wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:leaf"} {...others} />);
}

export default Component;
