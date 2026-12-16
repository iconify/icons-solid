import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/b/bqdj1l5_v.css';
import '../../css/b/bdc9veb2x.css';
import '../../css/i/ihc3bwhvg.css';
import '../../css/q/qoa6u60ik.css';
import '../../css/j/jxbnhnb6d.css';
import '../../css/u/u5_e_nbvz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="bqdj1l5_v"/><path class="bdc9veb2x wm-shine"/><path class="ihc3bwhvg wm-k"/><path class="qoa6u60ik wm-a"/><path class="jxbnhnb6d wm-s"/><path class="u5_e_nbvz wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:alarm-clock-off"} {...others} />);
}

export default Component;
