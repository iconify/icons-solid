import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zg0w87blo.css';
import '../../css/x/x_7nm5g7f.css';
import '../../css/v/vk9v1934g.css';
import '../../css/a/aixssybsy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="zg0w87blo"/><path class="x_7nm5g7f"/><path class="vk9v1934g"/><path class="aixssybsy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:chart-3-bold"} {...others} />);
}

export default Component;
