import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/f9xvl59oo.css';
import '../../css/n/nmiz4nbne.css';
import '../../css/q/qik8460ao.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="f9xvl59oo"/><path class="nmiz4nbne"/><path class="qik8460ao"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:crown-filled"} {...others} />);
}

export default Component;
