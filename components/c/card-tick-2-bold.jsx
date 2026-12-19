import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dkrlzubvx.css';
import '../../css/n/nvnbaebno.css';
import '../../css/i/i0-rlwbgs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="dkrlzubvx"/><path class="nvnbaebno"/><path class="i0-rlwbgs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:card-tick-2-bold"} {...others} />);
}

export default Component;
