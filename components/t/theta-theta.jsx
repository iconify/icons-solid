import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/z-cfyig1n.css';
import '../../css/t/tcneppb0d.css';
import '../../css/i/ix9agd63o.css';
import '../../css/z/zuss89b1v.css';
import '../../css/q/qc0yrgbht.css';
import '../../css/p/pxyheqb6v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="z-cfyig1n"/><path class="tcneppb0d"/><path class="ix9agd63o"/><path class="zuss89b1v"/><path class="qc0yrgbht"/><path class="pxyheqb6v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:theta-theta"} {...others} />);
}

export default Component;
