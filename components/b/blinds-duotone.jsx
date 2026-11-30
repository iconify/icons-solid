import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/h/hqu8-q-5e.css';
import '../../css/t/t9kqbuleo.css';
import '../../css/g/g2p51kbaw.css';
import '../../css/t/th_-hsbei.css';
import '../../css/w/wvee1b7zr.css';
import '../../css/q/q6cn95b-h.css';
import '../../css/d/d924_gv1g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="hqu8-q-5e"/><path class="t9kqbuleo"/><path class="g2p51kbaw"/><path class="th_-hsbei"/><path class="wvee1b7zr"/><path class="q6cn95b-h"/><path class="d924_gv1g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:blinds-duotone"} {...others} />);
}

export default Component;
