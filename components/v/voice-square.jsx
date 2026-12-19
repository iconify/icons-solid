import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k5eyk-vfr.css';
import '../../css/p/pp7fycp8z.css';
import '../../css/u/uy5h9v1dx.css';
import '../../css/o/o84ti5b9w.css';
import '../../css/g/gtode7bty.css';
import '../../css/q/qkllh3m2d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="k5eyk-vfr"/><path class="pp7fycp8z"/><path class="uy5h9v1dx"/><path class="o84ti5b9w"/><path class="gtode7bty"/><path class="qkllh3m2d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:voice-square"} {...others} />);
}

export default Component;
