import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/r8bkt9a7e.css';
import '../../css/e/e08wmbcks.css';
import '../../css/e/ej-r0f01k.css';
import '../../css/y/yyswytbkd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="r8bkt9a7e"/><path class="e08wmbcks"/><path class="ej-r0f01k"/><path class="yyswytbkd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:rotate-ccw-duotone"} {...others} />);
}

export default Component;
