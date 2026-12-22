import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/t/t7kd2x66e.css';
import '../../css/v/ve35zj56s.css';
import '../../css/y/yvj3x2b3f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="t7kd2x66e"/><path class="ve35zj56s"/><path class="yvj3x2b3f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:save-all"} {...others} />);
}

export default Component;
