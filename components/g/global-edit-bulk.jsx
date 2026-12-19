import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xjwuvfy_t.css';
import '../../css/w/w37lwcbqi.css';
import '../../css/o/o3vkoaboy.css';
import '../../css/s/sl1i8-bxi.css';
import '../../css/k/ksrjv5xsk.css';
import '../../css/e/ewi1_ybqc.css';
import '../../css/l/lgq17nk2z.css';
import '../../css/i/i54e9sb2h.css';
import '../../css/k/kve3vqbll.css';
import '../../css/b/b__-wl32f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="xjwuvfy_t"/><path class="w37lwcbqi"/><path class="o3vkoaboy"/><path class="sl1i8-bxi"/><path class="ksrjv5xsk"/><path class="ewi1_ybqc"/><path class="lgq17nk2z"/><path class="i54e9sb2h"/><path class="kve3vqbll"/><path class="b__-wl32f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:global-edit-bulk"} {...others} />);
}

export default Component;
