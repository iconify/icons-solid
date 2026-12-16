import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/n/nkxchqbvv.css';
import '../../css/k/ks0dt3bgw.css';
import '../../css/i/idx6q81pu.css';
import '../../css/y/yhtrmpbor.css';
import '../../css/h/ha0uxomua.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="nkxchqbvv wm-shadow"/><path class="ks0dt3bgw wm-k"/><path class="idx6q81pu wm-a"/><path class="wm-k yhtrmpbor"/><path class="ha0uxomua wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:kanban-engrave"} {...others} />);
}

export default Component;
