import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/r5ipocc2c.css';
import '../../css/y/yxtvh-xxr.css';
import '../../css/f/f30ojnbdp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="r5ipocc2c"/><path class="yxtvh-xxr"/><path class="f30ojnbdp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sagittarius-outline"} {...others} />);
}

export default Component;
