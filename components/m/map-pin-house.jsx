import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/t/t1y-cbbzh.css';
import '../../css/d/db5bf3bzn.css';
import '../../css/f/f_k41nbek.css';
import '../../css/w/wvo5208-a.css';
import '../../css/q/qx5lsfkjk.css';
import '../../css/y/y8hloib1d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="t1y-cbbzh wm-shadow"/><path class="db5bf3bzn"/><path class="f_k41nbek"/><path class="wvo5208-a"/><path class="qx5lsfkjk"/><path class="y8hloib1d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:map-pin-house"} {...others} />);
}

export default Component;
