import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fbjf1ob7h.css';
import '../../css/o/opr2hobhw.css';
import '../../css/n/nta9qibrp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="fbjf1ob7h"/><path class="opr2hobhw"/><path class="nta9qibrp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:dollar-square-bold"} {...others} />);
}

export default Component;
