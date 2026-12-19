import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i5v-5xbjr.css';
import '../../css/s/s8-0jobka.css';
import '../../css/v/vrwp6ubgm.css';
import '../../css/u/uhylgybmb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="i5v-5xbjr"/><path class="s8-0jobka"/><path class="vrwp6ubgm"/><path class="uhylgybmb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:percentage-circle-broken"} {...others} />);
}

export default Component;
