import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/d5cj46yoc.css';
import '../../css/v/vz9cn8ayh.css';
import '../../css/n/njqwu2ymy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="d5cj46yoc"/><path class="vz9cn8ayh"/><path class="njqwu2ymy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:face-mask-duo"} {...others} />);
}

export default Component;
