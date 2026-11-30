import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/e0lpaqbrq.css';
import '../../css/t/t4qbeccxe.css';
import '../../css/e/enkbw2bag.css';
import '../../css/n/n_6ff7kly.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="e0lpaqbrq"/><path class="t4qbeccxe"/><path class="enkbw2bag"/><path class="n_6ff7kly"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:redo-2-duotone"} {...others} />);
}

export default Component;
