import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wr-zjvd4k.css';
import '../../css/i/i1xgoe0uz.css';
import '../../css/x/xq2e6i-ir.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="wr-zjvd4k"/><path class="i1xgoe0uz"/><path class="xq2e6i-ir"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:buildings-2-bold"} {...others} />);
}

export default Component;
