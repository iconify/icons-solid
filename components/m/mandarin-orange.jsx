import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/elo6p4_by.css';
import '../../css/q/qtz5_5n-o.css';
import '../../css/l/lk2390bfz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="elo6p4_by"/><path class="qtz5_5n-o wm-a"/><path class="lk2390bfz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:mandarin-orange"} {...others} />);
}

export default Component;
