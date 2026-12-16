import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n1lsf0bnc.css';
import '../../css/a/am4caf5_m.css';
import '../../css/g/g0279mbgu.css';
import '../../css/l/lu9lwab4l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="n1lsf0bnc"><path class="am4caf5_m"/><path class="g0279mbgu wm-a"/><path class="lu9lwab4l wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:hospital-bed-solid"} {...others} />);
}

export default Component;
