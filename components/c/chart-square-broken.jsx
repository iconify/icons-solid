import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m5izxujgs.css';
import '../../css/u/uyno2hbgf.css';
import '../../css/n/n_ydu6bge.css';
import '../../css/n/nfy1apbww.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="m5izxujgs"/><path class="uyno2hbgf"/><path class="n_ydu6bge"/><path class="nfy1apbww"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:chart-square-broken"} {...others} />);
}

export default Component;
