import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/y/ynunpybpo.css';
import '../../css/s/st8f2kbik.css';
import '../../css/j/jno7h7b_l.css';
import '../../css/k/kd0k8bb4t.css';
import '../../css/e/easmnjlnk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="ynunpybpo"/><path class="st8f2kbik wm-k"/><path class="jno7h7b_l wm-a"/><path class="kd0k8bb4t wm-k"/><path class="easmnjlnk wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:taco-sketch"} {...others} />);
}

export default Component;
