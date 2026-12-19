import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/u/uk8jc7bcf.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/u/uwseyd1gv.css';
import '../../css/m/mtkukzbnz.css';
import '../../css/u/u0w44ud_q.css';
import '../../css/y/yr5v_tbfr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="uk8jc7bcf"/><g class="n52mgrb1s"><path class="uwseyd1gv"/><path class="mtkukzbnz"/></g><path class="u0w44ud_q"/><path class="yr5v_tbfr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bag-cross-2-twotone"} {...others} />);
}

export default Component;
