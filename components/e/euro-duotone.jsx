import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qecimy_qa.css';
import '../../css/d/djtc3y_ff.css';
import '../../css/i/i6ek94bzb.css';
import '../../css/x/xrifsibej.css';
import '../../css/d/d5yu6lbvq.css';
import '../../css/y/y022owxsj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="qecimy_qa"/><path class="djtc3y_ff"/><path class="i6ek94bzb"/><path class="xrifsibej"/><path class="d5yu6lbvq"/><path class="y022owxsj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:euro-duotone"} {...others} />);
}

export default Component;
