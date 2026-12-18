import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/w2xvarblk.css';
import '../../css/i/i4fsguqcd.css';
import '../../css/e/e3jrpbb0k.css';
import '../../css/z/zfpylgbcs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="w2xvarblk"/><path class="i4fsguqcd"/><path class="e3jrpbb0k"/><path class="zfpylgbcs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:avatar-remove"} {...others} />);
}

export default Component;
