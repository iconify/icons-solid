import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/q4lcxgbpz.css';
import '../../css/r/ru8ey_ffl.css';
import '../../css/q/q6tkc0bjx.css';
import '../../css/s/sv2ge1bov.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="q4lcxgbpz"/><path class="ru8ey_ffl wm-a"/><path class="q6tkc0bjx"/><path class="sv2ge1bov wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:sleigh-duo"} {...others} />);
}

export default Component;
