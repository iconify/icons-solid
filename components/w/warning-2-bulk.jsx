import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zbiz9tbfq.css';
import '../../css/n/nphye9j3p.css';
import '../../css/x/xmcbcbbmh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="zbiz9tbfq"/><path class="nphye9j3p"/><path class="xmcbcbbmh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:warning-2-bulk"} {...others} />);
}

export default Component;
