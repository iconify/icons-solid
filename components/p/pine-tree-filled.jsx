import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/orrvg8v6r.css';
import '../../css/z/zwgl8fabc.css';
import '../../css/z/z-g8vslsa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="orrvg8v6r"/><path class="zwgl8fabc"/><path class="z-g8vslsa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:pine-tree-filled"} {...others} />);
}

export default Component;
