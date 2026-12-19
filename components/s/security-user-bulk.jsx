import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yn20uws8d.css';
import '../../css/a/a3tfd01hq.css';
import '../../css/z/z4xsppcjo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="yn20uws8d"/><path class="a3tfd01hq"/><path class="z4xsppcjo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:security-user-bulk"} {...others} />);
}

export default Component;
