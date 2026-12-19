import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/akvnvwm5h.css';
import '../../css/u/ukshtwbli.css';
import '../../css/q/qhudq5byn.css';
import '../../css/o/o90qhcbbt.css';
import '../../css/t/tasl-pbvh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="akvnvwm5h"/><path class="ukshtwbli"/><path class="qhudq5byn"/><path class="o90qhcbbt"/><path class="tasl-pbvh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:magicpen-broken"} {...others} />);
}

export default Component;
