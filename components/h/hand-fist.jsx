import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qm_r6kbre.css';
import '../../css/g/gtsudurlh.css';
import '../../css/f/fi89fibvj.css';
import '../../css/j/jg5-otbxi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="qm_r6kbre"/><path class="gtsudurlh"/><path class="fi89fibvj"/><path class="jg5-otbxi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:hand-fist"} {...others} />);
}

export default Component;
