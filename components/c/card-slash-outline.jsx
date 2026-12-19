import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/arbt9bcul.css';
import '../../css/l/lg3em62uj.css';
import '../../css/q/qslx2j3ed.css';
import '../../css/d/d_nv9o2kr.css';
import '../../css/k/kq1fkdbrx.css';
import '../../css/c/cir84wb_f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="arbt9bcul"/><path class="lg3em62uj"/><path class="qslx2j3ed"/><path class="d_nv9o2kr"/><path class="kq1fkdbrx"/><path class="cir84wb_f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:card-slash-outline"} {...others} />);
}

export default Component;
