import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bj2n78bfa.css';
import '../../css/f/f6qq51jnz.css';
import '../../css/s/sdswpzb7r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="bj2n78bfa"/><path class="f6qq51jnz wm-a"/><path class="sdswpzb7r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:flask-round-duo"} {...others} />);
}

export default Component;
