import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gte0fccws.css';
import '../../css/m/m4vec2b7h.css';
import '../../css/d/d5hoh3bdf.css';
import '../../css/s/smp07gw-w.css';
import '../../css/t/tnx0p5bub.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="gte0fccws"/><path class="m4vec2b7h"/><path class="d5hoh3bdf"/><path class="smp07gw-w"/><path class="tnx0p5bub"/><path class="m4vec2b7h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:user-exclamation-point-duotone"} {...others} />);
}

export default Component;
