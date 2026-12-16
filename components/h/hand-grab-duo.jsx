import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/iwdbxi49z.css';
import '../../css/e/e4fdphdph.css';
import '../../css/t/t43p0ehnk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="iwdbxi49z wm-k"/><path class="e4fdphdph wm-k"/><path class="t43p0ehnk wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:hand-grab-duo"} {...others} />);
}

export default Component;
