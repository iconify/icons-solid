import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/l/ljv5wj_nl.css';
import '../../css/k/kfksajbbv.css';
import '../../css/e/e5i5ahbhf.css';
import '../../css/z/zmpsupbxk.css';
import '../../css/x/xt92fd6te.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="ljv5wj_nl"/><path class="kfksajbbv wm-shine"/><path class="e5i5ahbhf wm-k"/><path class="wm-a zmpsupbxk"/><path class="wm-deco xt92fd6te"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:wand"} {...others} />);
}

export default Component;
