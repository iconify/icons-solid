import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/k85y35-5q.css';
import '../../css/d/dc3o8mbeg.css';
import '../../css/u/u9wq4pbqz.css';
import '../../css/t/t9b6xhf-d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="k85y35-5q"/><path class="dc3o8mbeg"/><path class="u9wq4pbqz"/><path class="t9b6xhf-d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:quote-filled"} {...others} />);
}

export default Component;
