import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fuasgnbsd.css';
import '../../css/f/fz_wf0w-c.css';
import '../../css/x/xfekdgbnn.css';
import '../../css/k/k63z6gbxm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="fuasgnbsd wm-k"/><circle class="fz_wf0w-c"/><circle class="xfekdgbnn"/><path class="k63z6gbxm wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:octopus"} {...others} />);
}

export default Component;
