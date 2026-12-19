import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/l86mwbcyl.css';
import '../../css/v/vgdfj-0zd.css';
import '../../css/t/tk8u5kbfk.css';
import '../../css/s/sp4zmtpth.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="l86mwbcyl"/><path class="vgdfj-0zd"/><path class="tk8u5kbfk"/><path class="sp4zmtpth"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:recovery-convert-bulk"} {...others} />);
}

export default Component;
