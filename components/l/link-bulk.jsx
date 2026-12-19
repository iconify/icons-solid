import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/npqhigm9x.css';
import '../../css/x/xgbtrbcdy.css';
import '../../css/y/y4rkxjiry.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="npqhigm9x"/><path class="xgbtrbcdy"/><path class="y4rkxjiry"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:link-bulk"} {...others} />);
}

export default Component;
