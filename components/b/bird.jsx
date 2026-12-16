import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mdr0wco5b.css';
import '../../css/p/ptjgtotsi.css';
import '../../css/y/ylqmgynvb.css';
import '../../css/o/oynqodxrd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="mdr0wco5b"/><path class="ptjgtotsi wm-a"/><circle class="ylqmgynvb"/><path class="oynqodxrd wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:bird"} {...others} />);
}

export default Component;
