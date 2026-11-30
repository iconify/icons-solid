import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tox13-tcb.css';
import '../../css/z/z8zplwbdy.css';
import '../../css/d/d-x0w88do.css';
import '../../css/g/gx48f1hwz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="tox13-tcb"/><path class="z8zplwbdy"/><path class="d-x0w88do"/><path class="gx48f1hwz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:bell-filled"} {...others} />);
}

export default Component;
