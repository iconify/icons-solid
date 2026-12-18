import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/v/vh32xdbhp.css';
import '../../css/f/fy6gk2btu.css';
import '../../css/j/jiv82h8sg.css';
import '../../css/w/wx4ez4j3t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="vh32xdbhp"/><path class="fy6gk2btu"/><path class="jiv82h8sg"/><path class="wx4ez4j3t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:bell-off-2"} {...others} />);
}

export default Component;
