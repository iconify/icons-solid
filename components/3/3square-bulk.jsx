import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/d675g0bxe.css';
import '../../css/x/xtnt6t0zh.css';
import '../../css/x/xkqulkbud.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="d675g0bxe"/><path class="xtnt6t0zh"/><path class="xkqulkbud"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:3square-bulk"} {...others} />);
}

export default Component;
