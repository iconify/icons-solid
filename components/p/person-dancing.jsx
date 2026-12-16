import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/u/uqdmgobil.css';
import '../../css/u/uijbll8ll.css';
import '../../css/q/q0uneeb1c.css';
import '../../css/m/m65i-q5zt.css';
import '../../css/c/cat9v645n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="uqdmgobil wm-shadow"/><path class="uijbll8ll"/><path class="q0uneeb1c"/><path class="m65i-q5zt"/><path class="cat9v645n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:person-dancing"} {...others} />);
}

export default Component;
