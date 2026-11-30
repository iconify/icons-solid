import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tvc7l19uz.css';
import '../../css/t/tnqvncb2o.css';
import '../../css/e/ey1undbcc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="tvc7l19uz"/><path class="tnqvncb2o"/><path class="ey1undbcc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:equal-approximately-not"} {...others} />);
}

export default Component;
