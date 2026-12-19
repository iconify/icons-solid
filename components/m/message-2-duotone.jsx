import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/q/qd-wqoztb.css';
import '../../css/l/ljtrztbdy.css';
import '../../css/p/paiqlcboj.css';
import '../../css/o/owyoo7bbj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="qd-wqoztb"/><path class="ljtrztbdy"/></g><path class="paiqlcboj"/><path class="owyoo7bbj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:message-2-duotone"} {...others} />);
}

export default Component;
