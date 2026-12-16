import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mz52isg5o.css';
import '../../css/w/wbkrq8luj.css';
import '../../css/i/ijejc5g-y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="mz52isg5o"/><path class="wbkrq8luj wm-a"/><path class="ijejc5g-y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:trumpet-duo"} {...others} />);
}

export default Component;
