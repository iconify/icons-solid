import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ag448szuj.css';
import '../../css/y/yzbsfw6-n.css';
import '../../css/r/rik_3dbyz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ag448szuj"/><path class="yzbsfw6-n"/><path class="rik_3dbyz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:key-outline"} {...others} />);
}

export default Component;
