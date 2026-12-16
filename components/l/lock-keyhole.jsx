import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/c/cj5vslb_x.css';
import '../../css/j/jhngfddxn.css';
import '../../css/v/vmid3ac6z.css';
import '../../css/k/k_lyo2r1p.css';
import '../../css/u/ugzrm7bka.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="cj5vslb_x"/><path class="jhngfddxn wm-shine"/><path class="vmid3ac6z wm-k"/><path class="k_lyo2r1p wm-a"/><path class="ugzrm7bka wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:lock-keyhole"} {...others} />);
}

export default Component;
