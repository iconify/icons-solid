import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/ej-r0f01k.css';
import '../../css/y/yyswytbkd.css';
import '../../css/b/b_dv65b8k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ej-r0f01k"/><path class="yyswytbkd"/><path class="b_dv65b8k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:rotate-ccw-clock"} {...others} />);
}

export default Component;
