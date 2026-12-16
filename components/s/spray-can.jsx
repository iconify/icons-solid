import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/g8fb0scui.css';
import '../../css/t/tvax7rbba.css';
import '../../css/b/bd2ta-ytr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="g8fb0scui"/><path class="tvax7rbba wm-a"/><path class="bd2ta-ytr wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:spray-can"} {...others} />);
}

export default Component;
