import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g666kw52r.css';
import '../../css/m/mpq9yab4s.css';
import '../../css/q/qvg-mtf7c.css';
import '../../css/w/wzghz26bs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="g666kw52r"/><path class="mpq9yab4s"/><path class="qvg-mtf7c"/><path class="wzghz26bs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:box-2-outline"} {...others} />);
}

export default Component;
