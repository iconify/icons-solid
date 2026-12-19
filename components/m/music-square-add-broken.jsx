import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yxjrgccfg.css';
import '../../css/m/mops0tbnz.css';
import '../../css/k/k3x8h47no.css';
import '../../css/i/iyo_lub5b.css';
import '../../css/z/zpyje1gdp.css';
import '../../css/q/qa-o63bmg.css';
import '../../css/l/l4lojhqug.css';
import '../../css/u/uqj0ppbod.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yxjrgccfg"/><path class="mops0tbnz"/><path class="k3x8h47no"/><path class="iyo_lub5b"/><path class="zpyje1gdp"/><path class="qa-o63bmg"/><path class="l4lojhqug"/><path class="uqj0ppbod"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:music-square-add-broken"} {...others} />);
}

export default Component;
