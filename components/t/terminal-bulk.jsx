import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tj4ahacev.css';
import '../../css/w/w4tp09bko.css';
import '../../css/q/q5uxk04qw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="tj4ahacev"/><path class="w4tp09bko"/><path class="q5uxk04qw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:terminal-bulk"} {...others} />);
}

export default Component;
