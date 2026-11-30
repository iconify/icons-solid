import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cmdb48b0v.css';
import '../../css/d/dy6vw8bvt.css';
import '../../css/f/fnblhh02r.css';
import '../../css/s/sa64qow-s.css';
import '../../css/q/qjavnub5p.css';
import '../../css/f/fhbl5kbmk.css';
import '../../css/u/uw5kuce7r.css';
import '../../css/q/qjv88ob2e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="cmdb48b0v"/><path class="dy6vw8bvt"/><path class="fnblhh02r"/><path class="sa64qow-s"/><path class="qjavnub5p"/><path class="fhbl5kbmk"/><path class="uw5kuce7r"/><path class="qjv88ob2e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:letter-spacing-duotone"} {...others} />);
}

export default Component;
