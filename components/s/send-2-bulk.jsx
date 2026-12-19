import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hq1d47jdo.css';
import '../../css/i/i6xyasbfm.css';
import '../../css/y/y46gribru.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="hq1d47jdo"/><path class="i6xyasbfm"/><path class="y46gribru"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:send-2-bulk"} {...others} />);
}

export default Component;
