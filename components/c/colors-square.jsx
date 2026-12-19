import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qadnnsk5f.css';
import '../../css/z/zjps7x0vd.css';
import '../../css/x/xgd-yeifr.css';
import '../../css/q/qkllh3m2d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qadnnsk5f"/><path class="zjps7x0vd"/><path class="xgd-yeifr"/><path class="qkllh3m2d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:colors-square"} {...others} />);
}

export default Component;
