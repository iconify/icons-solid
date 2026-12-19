import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/m9p_b59_x.css';
import '../../css/d/d997z_bqy.css';
import '../../css/b/bdbgw7gym.css';
import '../../css/w/wti88yb5t.css';
import '../../css/k/kmr2crzhs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="m9p_b59_x"/><path class="d997z_bqy"/><path class="bdbgw7gym"/><path class="wti88yb5t"/><path class="kmr2crzhs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:glass-essetional-bulk"} {...others} />);
}

export default Component;
