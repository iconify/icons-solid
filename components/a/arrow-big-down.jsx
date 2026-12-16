import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/l/l95sqsb1j.css';
import '../../css/r/rtx6_poif.css';
import '../../css/j/jjkin3rvb.css';
import '../../css/o/oejewbcik.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="l95sqsb1j wm-shadow"/><path class="rtx6_poif wm-shadow"/><path class="jjkin3rvb"/><path class="oejewbcik"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:arrow-big-down"} {...others} />);
}

export default Component;
