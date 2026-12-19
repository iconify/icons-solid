import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hrgiiqbvh.css';
import '../../css/b/bzjv0856e.css';
import '../../css/p/p5dwrfzcx.css';
import '../../css/c/cb267w13v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="hrgiiqbvh"/><path class="bzjv0856e"/><path class="p5dwrfzcx"/><path class="cb267w13v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:coffee-bold"} {...others} />);
}

export default Component;
