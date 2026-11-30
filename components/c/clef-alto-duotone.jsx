import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bi2ubqbnx.css';
import '../../css/n/nynf443hf.css';
import '../../css/u/ubmwp-6aa.css';
import '../../css/h/h69khy9ca.css';
import '../../css/a/anzur7mth.css';
import '../../css/m/mpjdm200q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="bi2ubqbnx"/><path class="nynf443hf"/><path class="ubmwp-6aa"/><path class="h69khy9ca"/><path class="anzur7mth"/><path class="mpjdm200q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:clef-alto-duotone"} {...others} />);
}

export default Component;
