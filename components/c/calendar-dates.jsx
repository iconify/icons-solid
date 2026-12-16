import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/c/cf7nx1v6t.css';
import '../../css/m/m6joo21nb.css';
import '../../css/j/jrtgxzbcm.css';
import '../../css/j/j9x548b1l.css';
import '../../css/a/agbh7zajq.css';
import '../../css/n/n9942h1mh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="cf7nx1v6t wm-shadow"/><path class="m6joo21nb"/><path class="jrtgxzbcm"/><path class="j9x548b1l"/><path class="agbh7zajq"/><path class="n9942h1mh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:calendar-dates"} {...others} />);
}

export default Component;
