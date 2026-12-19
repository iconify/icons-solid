import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/unfvwdbgz.css';
import '../../css/k/kd5ug7q3t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="unfvwdbgz"/><path class="kd5ug7q3t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bookmark-2-twotone"} {...others} />);
}

export default Component;
