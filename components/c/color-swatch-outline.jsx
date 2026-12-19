import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/beugyz7hv.css';
import '../../css/d/dpu6xhbwd.css';
import '../../css/p/pxodmf-ch.css';
import '../../css/l/l76dimbhq.css';
import '../../css/w/wjfbemb1y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="beugyz7hv"/><path class="dpu6xhbwd"/><path class="pxodmf-ch"/><path class="l76dimbhq"/><path class="wjfbemb1y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:color-swatch-outline"} {...others} />);
}

export default Component;
