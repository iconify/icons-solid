import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k4k4exb0q.css';
import '../../css/b/bcb3273on.css';
import '../../css/k/kjy1ahain.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="k4k4exb0q"/><path class="bcb3273on"/><path class="kjy1ahain"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:unlock-twotone"} {...others} />);
}

export default Component;
