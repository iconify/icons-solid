import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vajax-0mf.css';
import '../../css/d/d-kd4zb6l.css';
import '../../css/j/j4po9lbmx.css';
import '../../css/k/kq4srebpe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="vajax-0mf"/><path class="d-kd4zb6l"/><path class="j4po9lbmx"/><path class="kq4srebpe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:chart-bar-decreasing"} {...others} />);
}

export default Component;
