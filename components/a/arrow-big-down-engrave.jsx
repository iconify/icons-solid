import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/q/q5c0racyg.css';
import '../../css/t/t2zwopbjg.css';
import '../../css/g/gr1ii3bgw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="q5c0racyg"/><path class="t2zwopbjg wm-shadow"/><path class="gr1ii3bgw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:arrow-big-down-engrave"} {...others} />);
}

export default Component;
