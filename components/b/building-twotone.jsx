import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wr91j8b3o.css';
import '../../css/x/x5qrqpbzh.css';
import '../../css/f/fpg8gib-x.css';
import '../../css/z/zaj54l7qx.css';
import '../../css/t/t0m7y-b2g.css';
import '../../css/g/ggq93b32u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wr91j8b3o"/><path class="x5qrqpbzh"/><path class="fpg8gib-x"/><path class="zaj54l7qx"/><path class="t0m7y-b2g"/><path class="ggq93b32u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:building-twotone"} {...others} />);
}

export default Component;
