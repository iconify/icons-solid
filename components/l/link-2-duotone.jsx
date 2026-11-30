import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/if4qhpxhy.css';
import '../../css/j/jm1dx-b1h.css';
import '../../css/x/xrmpbbbfu.css';
import '../../css/d/d4p0zrbcf.css';
import '../../css/h/hldo3t_ml.css';
import '../../css/f/fm3jhdoaf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="if4qhpxhy"/><path class="jm1dx-b1h"/><path class="xrmpbbbfu"/><path class="d4p0zrbcf"/><path class="hldo3t_ml"/><path class="fm3jhdoaf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:link-2-duotone"} {...others} />);
}

export default Component;
