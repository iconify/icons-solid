import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fgi7fjyfa.css';
import '../../css/q/q2e6_ub7i.css';
import '../../css/f/fixxy4gyt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="fgi7fjyfa"/><path class="q2e6_ub7i"/><path class="fixxy4gyt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:align-right-bulk"} {...others} />);
}

export default Component;
