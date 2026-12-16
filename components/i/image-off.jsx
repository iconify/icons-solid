import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/t/tn_3d9b0b.css';
import '../../css/c/cwhbfnber.css';
import '../../css/m/my-aw6btr.css';
import '../../css/q/q_75n5bkw.css';
import '../../css/z/zrq6vjfah.css';
import '../../css/n/nxxpsub0e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="tn_3d9b0b"/><path class="cwhbfnber"/><path class="my-aw6btr wm-shine"/><path class="q_75n5bkw wm-k"/><path class="wm-a zrq6vjfah"/><path class="nxxpsub0e wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:image-off"} {...others} />);
}

export default Component;
