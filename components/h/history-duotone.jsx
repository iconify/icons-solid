import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/t4s7isa1r.css';
import '../../css/r/rgbs3-g4c.css';
import '../../css/s/s5mkeab9f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="t4s7isa1r"/><path class="rgbs3-g4c"/><path class="s5mkeab9f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:history-duotone"} {...others} />);
}

export default Component;
