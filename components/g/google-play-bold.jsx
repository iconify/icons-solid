import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pvvggdcdc.css';
import '../../css/y/ymbmrydrl.css';
import '../../css/a/angmm31nt.css';
import '../../css/z/zu4r6fpjp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="pvvggdcdc"/><path class="ymbmrydrl"/><path class="angmm31nt"/><path class="zu4r6fpjp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:google-play-bold"} {...others} />);
}

export default Component;
