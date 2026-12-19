import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/ztmnhdc3a.css';
import '../../css/x/xc8rrtbpp.css';
import '../../css/y/y6flxowyo.css';
import '../../css/v/vecl42n1z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ztmnhdc3a"/><path class="xc8rrtbpp"/><path class="y6flxowyo"/><path class="vecl42n1z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:airpods-bold"} {...others} />);
}

export default Component;
