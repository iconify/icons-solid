import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tv7hhnbtp.css';
import '../../css/d/d0jqn_iij.css';
import '../../css/j/jenlinssq.css';
import '../../css/v/vdd06g1yx.css';
import '../../css/y/yaet50byx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="tv7hhnbtp wm-k"/><circle class="d0jqn_iij"/><circle class="jenlinssq"/><path class="vdd06g1yx"/><path class="wm-a yaet50byx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:black-cat"} {...others} />);
}

export default Component;
