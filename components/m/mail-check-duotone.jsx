import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wvmm6dbmm.css';
import '../../css/m/mbz4duvjr.css';
import '../../css/r/rhstsgbkl.css';
import '../../css/q/ql9w4rbqj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="wvmm6dbmm"/><path class="mbz4duvjr"/><path class="rhstsgbkl"/><path class="ql9w4rbqj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:mail-check-duotone"} {...others} />);
}

export default Component;
