import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/o/oxtc3pubf.css';
import '../../css/v/vry-qp7mo.css';
import '../../css/t/t7cfcdxdd.css';
import '../../css/v/vg055bcik.css';
import '../../css/k/krv9f-b1c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="oxtc3pubf"/><path class="vry-qp7mo"/><path class="t7cfcdxdd"/><path class="vg055bcik"/><path class="krv9f-b1c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:cooking-pot"} {...others} />);
}

export default Component;
