import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/um96vfdbr.css';
import '../../css/p/pj0cahbsb.css';
import '../../css/j/jpvgbf40d.css';
import '../../css/p/p_k7vcb_g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="um96vfdbr"/><path class="pj0cahbsb"/><path class="jpvgbf40d"/><path class="p_k7vcb_g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:circuit-breaker"} {...others} />);
}

export default Component;
