import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/n/nd1jusb2r.css';
import '../../css/v/vfyitqvfe.css';
import '../../css/y/yngda3bvc.css';
import '../../css/j/j835zw5-z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="nd1jusb2r"/><path class="vfyitqvfe"/><path class="yngda3bvc"/><path class="j835zw5-z"/><path class="irrffbcbq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:merge-cells-duotone"} {...others} />);
}

export default Component;
