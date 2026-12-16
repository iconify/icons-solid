import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/myeh8k04y.css';
import '../../css/e/ehbolgegt.css';
import '../../css/q/q2nddvb4y.css';
import '../../css/q/qv2xgvbek.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="myeh8k04y"/><path class="ehbolgegt wm-a"/><path class="q2nddvb4y"/><path class="qv2xgvbek wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:folder-input-duo"} {...others} />);
}

export default Component;
