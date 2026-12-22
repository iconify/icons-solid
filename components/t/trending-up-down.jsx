import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/o/ol2arjwsj.css';
import '../../css/u/uw5yukdbg.css';
import '../../css/w/wxgowpbij.css';
import '../../css/v/vhyom3b_m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="ol2arjwsj"/><path class="uw5yukdbg"/><path class="wxgowpbij"/><path class="vhyom3b_m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:trending-up-down"} {...others} />);
}

export default Component;
