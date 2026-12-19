import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/h91ih1xvj.css';
import '../../css/u/uuk-cabfr.css';
import '../../css/l/lp_adybjq.css';
import '../../css/p/pnb7vmdhc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="h91ih1xvj"/><path class="uuk-cabfr"/><path class="lp_adybjq"/><path class="pnb7vmdhc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:convertshape-2-outline"} {...others} />);
}

export default Component;
