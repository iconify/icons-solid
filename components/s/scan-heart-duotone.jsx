import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/h/h4ur6gb8c.css';
import '../../css/p/p0rrbmbkl.css';
import '../../css/f/f2j4vdbep.css';
import '../../css/s/sekj3oble.css';
import '../../css/g/gm31fdcmt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="h4ur6gb8c"/><path class="p0rrbmbkl"/><path class="f2j4vdbep"/><path class="sekj3oble"/><path class="gm31fdcmt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:scan-heart-duotone"} {...others} />);
}

export default Component;
