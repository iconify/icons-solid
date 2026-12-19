import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gaeevn-cz.css';
import '../../css/i/ikkg-cb0v.css';
import '../../css/y/y27_dibbv.css';
import '../../css/j/j7mfs5mav.css';
import '../../css/e/eo-__s4vg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gaeevn-cz"/><path class="ikkg-cb0v"/><path class="y27_dibbv"/><path class="j7mfs5mav"/><path class="eo-__s4vg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:format-square-broken"} {...others} />);
}

export default Component;
