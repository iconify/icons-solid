import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/h/hvborprnc.css';
import '../../css/k/kmy6gn7qp.css';
import '../../css/g/grqyr59ag.css';
import '../../css/g/g7uh5jbgi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="hvborprnc"/><path class="kmy6gn7qp wm-a"/><path class="grqyr59ag wm-k"/><path class="g7uh5jbgi wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:rat-sketch"} {...others} />);
}

export default Component;
