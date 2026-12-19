import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/f3zhvfg4a.css';
import '../../css/t/tcneppb0d.css';
import '../../css/i/ix9agd63o.css';
import '../../css/z/zuss89b1v.css';
import '../../css/q/qc0yrgbht.css';
import '../../css/m/m5izxujgs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="f3zhvfg4a"/><path class="tcneppb0d"/><path class="ix9agd63o"/><path class="zuss89b1v"/><path class="qc0yrgbht"/><path class="m5izxujgs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:theta-theta-broken"} {...others} />);
}

export default Component;
