import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/ae1rpixpb.css';
import '../../css/e/ec4ofwxnl.css';
import '../../css/s/sskn_1a4k.css';
import '../../css/j/j7mx2abhp.css';
import '../../css/q/q_oop7b_n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ae1rpixpb"/><path class="ec4ofwxnl"/><path class="sskn_1a4k"/><path class="j7mx2abhp"/><path class="q_oop7b_n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:keyboard-twotone"} {...others} />);
}

export default Component;
