import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xhqpmhbxp.css';
import '../../css/h/hc03yfquf.css';
import '../../css/k/kqg42j1sv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xhqpmhbxp"/><path class="hc03yfquf"/><path class="kqg42j1sv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:support-24h"} {...others} />);
}

export default Component;
