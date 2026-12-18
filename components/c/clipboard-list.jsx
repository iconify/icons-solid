import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pvn2--bfd.css';
import '../../css/t/t27gsebrm.css';
import '../../css/r/rkxvab8tp.css';
import '../../css/q/qp2kinbwv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="pvn2--bfd"/><path class="t27gsebrm"/><path class="rkxvab8tp"/><path class="qp2kinbwv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:clipboard-list"} {...others} />);
}

export default Component;
