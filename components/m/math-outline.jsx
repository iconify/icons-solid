import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x028sse9a.css';
import '../../css/g/gljbt95ee.css';
import '../../css/u/ufr3g_hkt.css';
import '../../css/t/t5hwftb9v.css';
import '../../css/q/qygex_pic.css';
import '../../css/y/y5ewj8bsl.css';
import '../../css/v/voase1bqp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="x028sse9a"/><path class="gljbt95ee"/><path class="ufr3g_hkt"/><path class="t5hwftb9v"/><path class="qygex_pic"/><path class="y5ewj8bsl"/><path class="voase1bqp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:math-outline"} {...others} />);
}

export default Component;
