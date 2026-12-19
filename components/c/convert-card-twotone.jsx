import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/swuojqbdn.css';
import '../../css/z/z-p267w1r.css';
import '../../css/y/yiks8rbky.css';
import '../../css/j/jho_vmboj.css';
import '../../css/d/dmnwtybho.css';
import '../../css/j/jkpt-f00q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="swuojqbdn"/><path class="z-p267w1r"/><path class="yiks8rbky"/><path class="jho_vmboj"/><path class="dmnwtybho"/><path class="jkpt-f00q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:convert-card-twotone"} {...others} />);
}

export default Component;
