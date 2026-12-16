import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/i/icn8hubjb.css';
import '../../css/z/zt211jlvm.css';
import '../../css/p/p_4xi9bpt.css';
import '../../css/c/c6fb-jbnd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="icn8hubjb wm-k"/><path class="zt211jlvm"/><path class="p_4xi9bpt"/><path class="c6fb-jbnd wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:trash-x"} {...others} />);
}

export default Component;
