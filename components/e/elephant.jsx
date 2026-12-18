import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/otpx7sfge.css';
import '../../css/l/lkkc5-_gn.css';
import '../../css/a/as3pht0op.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="otpx7sfge"/><path class="lkkc5-_gn"/><circle class="as3pht0op"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:elephant"} {...others} />);
}

export default Component;
