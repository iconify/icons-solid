import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/h/htn6i9b_m.css';
import '../../css/k/k43m5ibjz.css';
import '../../css/w/wg8rm1cao.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="htn6i9b_m"/><path class="k43m5ibjz"/><path class="wg8rm1cao"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:move-down"} {...others} />);
}

export default Component;
