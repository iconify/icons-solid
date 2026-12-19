import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/klpatrehb.css';
import '../../css/b/bxyl7_o5r.css';
import '../../css/q/qqlrgcc7b.css';
import '../../css/w/wwwxobcka.css';
import '../../css/s/s8iunibhi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="klpatrehb"/><path class="bxyl7_o5r"/><path class="qqlrgcc7b"/><path class="wwwxobcka"/><path class="s8iunibhi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:receipt-2-twotone"} {...others} />);
}

export default Component;
