import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zsx3jqgti.css';
import '../../css/j/jt7lqbbkn.css';
import '../../css/l/l6ctvcbed.css';
import '../../css/s/s10_f2bqs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zsx3jqgti"/><path class="jt7lqbbkn"/><path class="l6ctvcbed"/><path class="s10_f2bqs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:trade-broken"} {...others} />);
}

export default Component;
