import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uwx98z57t.css';
import '../../css/i/i5v-5xbjr.css';
import '../../css/s/s8-0jobka.css';
import '../../css/v/vrwp6ubgm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="uwx98z57t"/><path class="i5v-5xbjr"/><path class="s8-0jobka"/><path class="vrwp6ubgm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:percentage-square-broken"} {...others} />);
}

export default Component;
