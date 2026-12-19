import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k7o4iebcn.css';
import '../../css/e/e4t4bbbpp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="k7o4iebcn"/><path class="e4t4bbbpp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:rotate-left-grid-twotone"} {...others} />);
}

export default Component;
