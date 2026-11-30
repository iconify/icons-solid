import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c9arh1nhy.css';
import '../../css/h/h7nz00b-r.css';
import '../../css/m/mdusx5buj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="c9arh1nhy"/><path class="h7nz00b-r"/><path class="mdusx5buj"/><path class="h7nz00b-r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:award-duotone"} {...others} />);
}

export default Component;
