import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dektk_bnx.css';
import '../../css/t/tt4m7ub8b.css';
import '../../css/i/ismzgnb2m.css';
import '../../css/a/ae9tfkd-z.css';
import '../../css/u/uhylgybmb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dektk_bnx"/><path class="tt4m7ub8b"/><path class="ismzgnb2m"/><path class="ae9tfkd-z"/><path class="uhylgybmb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wanchain-wan-broken"} {...others} />);
}

export default Component;
