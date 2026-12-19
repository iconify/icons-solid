import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/w35yin4ty.css';
import '../../css/u/ub1hjzb9l.css';
import '../../css/b/brkfqjbwm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="w35yin4ty"/><path class="ub1hjzb9l"/><path class="brkfqjbwm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:vuesax-company-logos-bulk"} {...others} />);
}

export default Component;
