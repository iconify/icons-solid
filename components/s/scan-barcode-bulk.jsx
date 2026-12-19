import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/q5fswv56b.css';
import '../../css/z/zcb6j4b0k.css';
import '../../css/t/tg-breyic.css';
import '../../css/z/z4g2ijpvn.css';
import '../../css/r/rzrdo_bmf.css';
import '../../css/k/ku_rs74wf.css';
import '../../css/n/n3eqg0_2u.css';
import '../../css/u/ue3u-ygik.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="q5fswv56b"/><path class="zcb6j4b0k"/><path class="tg-breyic"/><path class="z4g2ijpvn"/><path class="rzrdo_bmf"/><path class="ku_rs74wf"/><path class="n3eqg0_2u"/><path class="ue3u-ygik"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:scan-barcode-bulk"} {...others} />);
}

export default Component;
