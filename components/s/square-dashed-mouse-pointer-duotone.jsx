import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/r/riira9pvx.css';
import '../../css/t/t835xrfxr.css';
import '../../css/l/legkyvbjr.css';
import '../../css/c/c9z6zb8zk.css';
import '../../css/t/tibhntbsa.css';
import '../../css/v/vsc0xobdf.css';
import '../../css/q/qy90dzbrc.css';
import '../../css/w/w8wyb2a-m.css';
import '../../css/t/t-foj0b5p.css';
import '../../css/k/kap170y8b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="riira9pvx"/><path class="t835xrfxr"/><path class="legkyvbjr"/><path class="c9z6zb8zk"/><path class="tibhntbsa"/><path class="vsc0xobdf"/><path class="qy90dzbrc"/><path class="w8wyb2a-m"/><path class="t-foj0b5p"/><path class="kap170y8b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:square-dashed-mouse-pointer-duotone"} {...others} />);
}

export default Component;
