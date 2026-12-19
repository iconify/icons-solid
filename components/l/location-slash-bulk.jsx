import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mu8hmcbgw.css';
import '../../css/l/lr2r-y2zt.css';
import '../../css/b/bo9u0zvxo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="mu8hmcbgw"/><path class="lr2r-y2zt"/><path class="bo9u0zvxo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:location-slash-bulk"} {...others} />);
}

export default Component;
