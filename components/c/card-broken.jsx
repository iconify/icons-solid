import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/oq1q8sbgx.css';
import '../../css/o/oilpl36ld.css';
import '../../css/f/fldn26bwk.css';
import '../../css/w/wyx_e2jfn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="oq1q8sbgx"/><path class="oilpl36ld"/><path class="fldn26bwk"/><path class="wyx_e2jfn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:card-broken"} {...others} />);
}

export default Component;
