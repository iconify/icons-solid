import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/n/n80wuvuxp.css';
import '../../css/z/znlo4j4ta.css';
import '../../css/c/cppgcnbkj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="n80wuvuxp wm-k"/><path class="wm-a znlo4j4ta"/><path class="cppgcnbkj wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:cloud-moon-rain"} {...others} />);
}

export default Component;
