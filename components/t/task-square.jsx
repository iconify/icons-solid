import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/p/p6_q2tz5p.css';
import '../../css/e/ew3okb-4p.css';
import '../../css/p/pku0mhbzs.css';
import '../../css/a/abw-qdbcq.css';
import '../../css/f/fowo-6w1j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="p6_q2tz5p"/><path class="ew3okb-4p"/><path class="pku0mhbzs"/><path class="abw-qdbcq"/><path class="fowo-6w1j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:task-square"} {...others} />);
}

export default Component;
