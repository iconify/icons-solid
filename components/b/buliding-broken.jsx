import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/y/yw2wdncae.css';
import '../../css/v/v6praboqa.css';
import '../../css/u/u_27mcc5i.css';
import '../../css/r/r9p3g3_bb.css';
import '../../css/r/r37ni4btx.css';
import '../../css/n/n7p7q1b5m.css';
import '../../css/c/csa0kac-v.css';
import '../../css/x/xkv5znu2q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="yw2wdncae"/><path class="v6praboqa"/><path class="u_27mcc5i"/><path class="r9p3g3_bb"/><path class="r37ni4btx"/><path class="n7p7q1b5m"/><path class="csa0kac-v"/><path class="xkv5znu2q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:buliding-broken"} {...others} />);
}

export default Component;
