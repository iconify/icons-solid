import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wjdg70bzl.css';
import '../../css/y/yroaxjbvg.css';
import '../../css/s/sl1i8-bxi.css';
import '../../css/k/ksrjv5xsk.css';
import '../../css/e/ewi1_ybqc.css';
import '../../css/j/jlxhwm_gc.css';
import '../../css/i/i54e9sb2h.css';
import '../../css/k/kve3vqbll.css';
import '../../css/b/b__-wl32f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="wjdg70bzl"/><path class="yroaxjbvg"/><path class="sl1i8-bxi"/><path class="ksrjv5xsk"/><path class="ewi1_ybqc"/><path class="jlxhwm_gc"/><path class="i54e9sb2h"/><path class="kve3vqbll"/><path class="b__-wl32f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:global-refresh-bulk"} {...others} />);
}

export default Component;
