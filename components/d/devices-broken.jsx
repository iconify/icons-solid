import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yx80_wb5d.css';
import '../../css/s/s5qzc47hl.css';
import '../../css/c/c6vcvl3hk.css';
import '../../css/h/hktok9bql.css';
import '../../css/j/j3k05ronz.css';
import '../../css/s/sp-snzbtt.css';
import '../../css/k/k_d94na8d.css';
import '../../css/o/o_355-buh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yx80_wb5d"/><path class="s5qzc47hl"/><path class="c6vcvl3hk"/><path class="hktok9bql"/><path class="j3k05ronz"/><path class="sp-snzbtt"/><path class="k_d94na8d"/><path class="o_355-buh"/><path class="sp-snzbtt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:devices-broken"} {...others} />);
}

export default Component;
