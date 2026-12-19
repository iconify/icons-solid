import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cuykyvb4m.css';
import '../../css/m/mshg2kb_s.css';
import '../../css/j/jrh84kb7s.css';
import '../../css/u/u_eaz9b6c.css';
import '../../css/q/qdi4j3irg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="cuykyvb4m"/><path class="mshg2kb_s"/><path class="jrh84kb7s"/><path class="u_eaz9b6c"/><path class="qdi4j3irg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:receipt-discount-outline"} {...others} />);
}

export default Component;
