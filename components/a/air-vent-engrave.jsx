import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/p/pfvspld6w.css';
import '../../css/y/ysd-7sq7r.css';
import '../../css/o/ocdsyibpg.css';
import '../../css/j/j_apmwb1h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="pfvspld6w wm-k"/><path class="wm-shadow ysd-7sq7r"/><path class="ocdsyibpg wm-k"/><path class="j_apmwb1h wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:air-vent-engrave"} {...others} />);
}

export default Component;
