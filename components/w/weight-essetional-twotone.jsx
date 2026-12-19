import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wced9ebpw.css';
import '../../css/r/r4x7l3bro.css';
import '../../css/k/k8624jmkn.css';
import '../../css/s/s8u53vbkg.css';
import '../../css/m/mrrg-1bdl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wced9ebpw"/><path class="r4x7l3bro"/><path class="k8624jmkn"/><path class="s8u53vbkg"/><path class="mrrg-1bdl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:weight-essetional-twotone"} {...others} />);
}

export default Component;
