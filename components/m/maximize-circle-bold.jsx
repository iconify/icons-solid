import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x4p9z4pfm.css';
import '../../css/z/zsbkriltv.css';
import '../../css/k/k0r2azckq.css';
import '../../css/z/zzj8onl-d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="x4p9z4pfm"/><path class="zsbkriltv"/><path class="k0r2azckq"/><path class="zzj8onl-d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:maximize-circle-bold"} {...others} />);
}

export default Component;
