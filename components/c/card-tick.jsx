import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gg6hyubxb.css';
import '../../css/q/qgj6ntf8k.css';
import '../../css/z/zo7_-_btx.css';
import '../../css/q/qa-o63bmg.css';
import '../../css/u/uwx89w59x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gg6hyubxb"/><path class="qgj6ntf8k"/><path class="zo7_-_btx"/><path class="qa-o63bmg"/><path class="uwx89w59x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:card-tick"} {...others} />);
}

export default Component;
