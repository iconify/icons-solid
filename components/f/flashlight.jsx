import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/f/f7kzt9vmi.css';
import '../../css/i/ibg9vkbpd.css';
import '../../css/h/hiz33fbfl.css';
import '../../css/j/jynpnoe9b.css';
import '../../css/e/e9p4rabpr.css';
import '../../css/h/hskdufbzl.css';
import '../../css/r/rta5_4b0w.css';
import '../../css/j/j7lxnv59u.css';
import '../../css/o/ole0moapk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="f7kzt9vmi"/><path class="ibg9vkbpd"/><path class="hiz33fbfl wm-shine"/><path class="jynpnoe9b wm-k"/><path class="e9p4rabpr wm-a"/><path class="hskdufbzl wm-s"/><path class="rta5_4b0w"/><path class="j7lxnv59u"/><path class="ole0moapk wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:flashlight"} {...others} />);
}

export default Component;
