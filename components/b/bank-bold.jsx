import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zb2ta-v3o.css';
import '../../css/r/rq87wacus.css';
import '../../css/m/mqop--bqt.css';
import '../../css/b/b480_hbat.css';
import '../../css/s/sr2rbtbls.css';
import '../../css/d/d5g-6f4gk.css';
import '../../css/p/pjf_qx9op.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="zb2ta-v3o"/><path class="rq87wacus"/><path class="mqop--bqt"/><path class="b480_hbat"/><path class="sr2rbtbls"/><path class="d5g-6f4gk"/><path class="pjf_qx9op"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bank-bold"} {...others} />);
}

export default Component;
