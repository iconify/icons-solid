import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yiks8rbky.css';
import '../../css/m/mimpewifw.css';
import '../../css/r/r4jmg_7bi.css';
import '../../css/l/ll0mf6b8d.css';
import '../../css/c/c9bo22omp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yiks8rbky"/><path class="mimpewifw"/><path class="r4jmg_7bi"/><path class="ll0mf6b8d"/><path class="c9bo22omp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:card-coin-broken"} {...others} />);
}

export default Component;
