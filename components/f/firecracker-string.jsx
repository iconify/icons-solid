import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qmwovd7ps.css';
import '../../css/y/y3zhu5w-e.css';
import '../../css/s/s078ohw9z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="qmwovd7ps wm-k"/><path class="y3zhu5w-e"/><path class="s078ohw9z wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:firecracker-string"} {...others} />);
}

export default Component;
