import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/swuojqbdn.css';
import '../../css/n/nv6vs-bfd.css';
import '../../css/y/yiks8rbky.css';
import '../../css/m/mo03_2nqg.css';
import '../../css/r/r4jmg_7bi.css';
import '../../css/l/ll0mf6b8d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="swuojqbdn"/><path class="nv6vs-bfd"/><path class="yiks8rbky"/><path class="mo03_2nqg"/><path class="r4jmg_7bi"/><path class="ll0mf6b8d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:convert-card-broken"} {...others} />);
}

export default Component;
