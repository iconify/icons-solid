import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bqrl71bss.css';
import '../../css/y/y9-l1q6vy.css';
import '../../css/t/t7ap2xf9g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="bqrl71bss"/><path class="y9-l1q6vy"/><path class="t7ap2xf9g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:shield-search-bold"} {...others} />);
}

export default Component;
