import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c15s-ep8c.css';
import '../../css/f/f67kncvlc.css';
import '../../css/r/r_ahr7b9c.css';
import '../../css/i/i5thtfb6q.css';
import '../../css/v/v5he4mb3o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="c15s-ep8c"/><path class="f67kncvlc wm-a"/><path class="r_ahr7b9c wm-a"/><path class="i5thtfb6q"/><path class="v5he4mb3o wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:crutch-duo"} {...others} />);
}

export default Component;
