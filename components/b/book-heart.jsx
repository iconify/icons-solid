import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/s/skuljbbcm.css';
import '../../css/g/gf-h79b2h.css';
import '../../css/y/y6e2gtsmg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="skuljbbcm"/><path class="gf-h79b2h"/><path class="y6e2gtsmg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:book-heart"} {...others} />);
}

export default Component;
