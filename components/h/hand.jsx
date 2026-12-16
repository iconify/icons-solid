import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/iguh-w1oo.css';
import '../../css/k/kr7knrbak.css';
import '../../css/t/t2qmlsvzx.css';
import '../../css/l/ll4gatbkp.css';
import '../../css/w/wpooy1c5h.css';
import '../../css/v/vu7lhy9jo.css';
import '../../css/q/qjv_gmcme.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="iguh-w1oo wm-k"/><path class="kr7knrbak wm-k"/><path class="t2qmlsvzx wm-k"/><path class="ll4gatbkp wm-shine"/><path class="wm-k wpooy1c5h"/><path class="vu7lhy9jo wm-k"/><path class="qjv_gmcme wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:hand"} {...others} />);
}

export default Component;
