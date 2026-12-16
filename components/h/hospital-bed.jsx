import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/e/eiuqlcbfz.css';
import '../../css/f/fvhuhacko.css';
import '../../css/s/sksnpbc_v.css';
import '../../css/d/dhr4xfzjm.css';
import '../../css/y/y53-5oyfj.css';
import '../../css/j/jahft3apr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="eiuqlcbfz wm-shadow"/><path class="fvhuhacko"/><path class="sksnpbc_v"/><path class="dhr4xfzjm"/><path class="y53-5oyfj"/><path class="jahft3apr wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:hospital-bed"} {...others} />);
}

export default Component;
