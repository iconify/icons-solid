import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qhs942bcg.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bd74pubrl.css';
import '../../css/i/i0k_qebez.css';
import '../../css/p/p5wrtcb1s.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="qhs942bcg secondary"/><g class="dt0cm9dhy primary"><path class="bd74pubrl"/><path class="i0k_qebez"/><path class="p5wrtcb1s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:phone-record-duo"} {...others} />);
}

export default Component;
