import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/w/wrxuqevaw.css';
import '../../css/a/an1a7blys.css';
import '../../css/h/hkbjfbcgd.css';
import '../../css/m/mfx3koa1r.css';
import '../../css/v/vourqcczb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="wrxuqevaw"/><path class="an1a7blys"/><path class="hkbjfbcgd"/><path class="mfx3koa1r"/><path class="vourqcczb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:moneys-broken"} {...others} />);
}

export default Component;
