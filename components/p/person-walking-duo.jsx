import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rqxhcbbmz.css';
import '../../css/e/eksvmw3lk.css';
import '../../css/r/r0t85no9f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="rqxhcbbmz"/><path class="eksvmw3lk wm-a"/><path class="r0t85no9f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:person-walking-duo"} {...others} />);
}

export default Component;
