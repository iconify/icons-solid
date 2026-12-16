import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/n/nl_elacjj.css';
import '../../css/y/y2pitt7iq.css';
import '../../css/s/sx8leljzt.css';
import '../../css/w/w8bklccxc.css';
import '../../css/v/v-4o6sb2b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="nl_elacjj"/><path class="y2pitt7iq"/><path class="sx8leljzt wm-k"/><path class="w8bklccxc wm-a"/><path class="v-4o6sb2b wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:north-star"} {...others} />);
}

export default Component;
