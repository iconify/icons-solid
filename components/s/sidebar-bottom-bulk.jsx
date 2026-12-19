import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x5o0zfnbo.css';
import '../../css/q/qqsrt-bnt.css';
import '../../css/g/g7ioaebom.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="x5o0zfnbo"/><path class="qqsrt-bnt"/><path class="g7ioaebom"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sidebar-bottom-bulk"} {...others} />);
}

export default Component;
