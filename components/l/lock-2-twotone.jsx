import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xvcwjnbeg.css';
import '../../css/k/k4k4exb0q.css';
import '../../css/f/f5e3j8z_l.css';
import '../../css/x/x9oeu1b1v.css';
import '../../css/q/qbbfvvz-o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xvcwjnbeg"/><path class="k4k4exb0q"/><path class="f5e3j8z_l"/><path class="x9oeu1b1v"/><path class="qbbfvvz-o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:lock-2-twotone"} {...others} />);
}

export default Component;
