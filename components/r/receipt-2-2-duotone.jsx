import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/m/mi2ev9yqz.css';
import '../../css/c/cca7nxb6m.css';
import '../../css/a/aporv1bll.css';
import '../../css/k/ko22-rb0a.css';
import '../../css/q/qqbk7vt0e.css';
import '../../css/q/q9jop6bpv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="mi2ev9yqz"/><path class="cca7nxb6m"/><path class="aporv1bll"/></g><path class="ko22-rb0a"/><path class="qqbk7vt0e"/><path class="q9jop6bpv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:receipt-2-2-duotone"} {...others} />);
}

export default Component;
