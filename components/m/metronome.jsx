import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/q3wy39b0c.css';
import '../../css/i/i-nd1lbzh.css';
import '../../css/c/c_m8q_hrm.css';
import '../../css/w/ww19_2voa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="q3wy39b0c"/><path class="i-nd1lbzh"/><path class="c_m8q_hrm"/><path class="ww19_2voa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:metronome"} {...others} />);
}

export default Component;
