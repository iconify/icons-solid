import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/f_pd8mbjs.css';
import '../../css/q/qo_lx0fls.css';
import '../../css/k/ktzvi-b3w.css';
import '../../css/h/hmqb92yej.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="f_pd8mbjs"/><path class="qo_lx0fls"/><path class="ktzvi-b3w"/><path class="hmqb92yej"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:gemini-outline"} {...others} />);
}

export default Component;
