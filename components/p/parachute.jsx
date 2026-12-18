import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/o-j_y9b_q.css';
import '../../css/q/qfgocb78e.css';
import '../../css/x/x0s6cv2jc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="o-j_y9b_q"/><path class="qfgocb78e"/><path class="x0s6cv2jc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:parachute"} {...others} />);
}

export default Component;
