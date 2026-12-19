import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/n-qfpihxq.css';
import '../../css/h/hl485kbwt.css';
import '../../css/z/z3xgsmbkk.css';
import '../../css/c/c5lkmccoo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="n-qfpihxq"/><path class="hl485kbwt"/><path class="z3xgsmbkk"/><path class="c5lkmccoo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:clipboard-close-outline"} {...others} />);
}

export default Component;
