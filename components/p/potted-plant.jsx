import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/q/qpghogxhl.css';
import '../../css/j/jjes8z95o.css';
import '../../css/f/fwpz3fs0j.css';
import '../../css/m/mpvr-uwjn.css';
import '../../css/f/fy5m9obzw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="qpghogxhl wm-shadow"/><path class="jjes8z95o wm-shadow"/><path class="fwpz3fs0j"/><path class="mpvr-uwjn"/><path class="fy5m9obzw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:potted-plant"} {...others} />);
}

export default Component;
