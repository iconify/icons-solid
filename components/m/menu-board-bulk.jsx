import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wzlpbdc_v.css';
import '../../css/k/kw5ig5lnj.css';
import '../../css/p/plj7g7b8x.css';
import '../../css/t/ts_rhon9c.css';
import '../../css/d/djv8w3ydt.css';
import '../../css/e/exsaw9t1f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="wzlpbdc_v"/><path class="kw5ig5lnj"/><path class="plj7g7b8x"/><path class="ts_rhon9c"/><path class="djv8w3ydt"/><path class="exsaw9t1f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:menu-board-bulk"} {...others} />);
}

export default Component;
