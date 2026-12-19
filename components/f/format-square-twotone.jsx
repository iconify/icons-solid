import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dyex14bqk.css';
import '../../css/i/ikkg-cb0v.css';
import '../../css/h/h0knjub0e.css';
import '../../css/j/j7mfs5mav.css';
import '../../css/e/eo-__s4vg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dyex14bqk"/><path class="ikkg-cb0v"/><path class="h0knjub0e"/><path class="j7mfs5mav"/><path class="eo-__s4vg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:format-square-twotone"} {...others} />);
}

export default Component;
