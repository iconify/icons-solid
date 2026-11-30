import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gclt4izit.css';
import '../../css/d/d_62o9boh.css';
import '../../css/n/nbib5l08z.css';
import '../../css/c/c8ypqbc8z.css';
import '../../css/f/fpzkc4qma.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="gclt4izit"/><path class="d_62o9boh"/><path class="nbib5l08z"/><path class="c8ypqbc8z"/><path class="fpzkc4qma"/><path class="d_62o9boh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:gift-duotone"} {...others} />);
}

export default Component;
