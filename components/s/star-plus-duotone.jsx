import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yyfu13bkn.css';
import '../../css/g/g_4d_1o-q.css';
import '../../css/o/okp7pp4nk.css';
import '../../css/e/e68h271iz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="yyfu13bkn"/><path class="g_4d_1o-q"/><path class="okp7pp4nk"/><path class="e68h271iz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:star-plus-duotone"} {...others} />);
}

export default Component;
