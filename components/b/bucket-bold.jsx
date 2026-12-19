import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/r4zu-pb_a.css';
import '../../css/v/v026g4akn.css';
import '../../css/q/qiyo2ub3k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="r4zu-pb_a"/><path class="v026g4akn"/><path class="qiyo2ub3k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bucket-bold"} {...others} />);
}

export default Component;
