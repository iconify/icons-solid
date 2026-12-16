import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/k/k1s5_fbuz.css';
import '../../css/q/qf_924fky.css';
import '../../css/e/ep3sutdtp.css';
import '../../css/e/ewj_elbwa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="k1s5_fbuz"/><path class="qf_924fky wm-shadow"/><path class="ep3sutdtp"/><path class="ewj_elbwa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:tram-front-engrave"} {...others} />);
}

export default Component;
