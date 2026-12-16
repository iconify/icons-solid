import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/i/iy2oxqbpg.css';
import '../../css/d/dexb08hpg.css';
import '../../css/c/cn6dgtdbs.css';
import '../../css/p/pjlqsvbpt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="iy2oxqbpg wm-k"/><path class="dexb08hpg wm-a"/><path class="cn6dgtdbs wm-k"/><path class="pjlqsvbpt wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:person-dancing-sketch"} {...others} />);
}

export default Component;
