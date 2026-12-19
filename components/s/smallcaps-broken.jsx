import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kvhx-eppb.css';
import '../../css/u/u-3vz5hso.css';
import '../../css/w/wguwo3bzm.css';
import '../../css/c/cku1zpbit.css';
import '../../css/c/cip-g6e6o.css';
import '../../css/s/se686ucwl.css';
import '../../css/a/al1oztbsu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kvhx-eppb"/><path class="u-3vz5hso"/><path class="wguwo3bzm"/><path class="cku1zpbit"/><path class="cip-g6e6o"/><path class="se686ucwl"/><path class="al1oztbsu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:smallcaps-broken"} {...others} />);
}

export default Component;
