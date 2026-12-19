import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xvcwjnbeg.css';
import '../../css/k/kjy1ahain.css';
import '../../css/k/k4k4exb0q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xvcwjnbeg"/><path class="kjy1ahain"/><path class="k4k4exb0q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:lock-twotone"} {...others} />);
}

export default Component;
