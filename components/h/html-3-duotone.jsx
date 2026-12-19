import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/r/rkken_pys.css';
import '../../css/l/l_k5akbzq.css';
import '../../css/b/ba9th1brk.css';
import '../../css/s/sfo1a2baa.css';
import '../../css/q/qb70fvq6h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="rkken_pys"/><path class="l_k5akbzq"/></g><path class="ba9th1brk"/><path class="sfo1a2baa"/><path class="qb70fvq6h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:html-3-duotone"} {...others} />);
}

export default Component;
