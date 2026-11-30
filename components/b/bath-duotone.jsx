import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/knf4fwbai.css';
import '../../css/j/jad-tgq8k.css';
import '../../css/h/h1fkribzf.css';
import '../../css/x/x26a8iq1c.css';
import '../../css/b/b6wo4xk7b.css';
import '../../css/t/tvv5m9oug.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="knf4fwbai"/><path class="jad-tgq8k"/><path class="h1fkribzf"/><path class="x26a8iq1c"/><path class="b6wo4xk7b"/><path class="tvv5m9oug"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:bath-duotone"} {...others} />);
}

export default Component;
