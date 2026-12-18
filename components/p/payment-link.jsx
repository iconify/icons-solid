import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/v_-he28yu.css';
import '../../css/s/sqks6_l1b.css';
import '../../css/d/dlhrvhonc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="v_-he28yu"/><line x1="7.73" x2="11.27" y1="11.27" y2="7.73"/><circle class="sqks6_l1b"/><path class="dlhrvhonc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:payment-link"} {...others} />);
}

export default Component;
