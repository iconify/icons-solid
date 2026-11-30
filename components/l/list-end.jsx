import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zpqeanbke.css';
import '../../css/m/mhc0t8j4j.css';
import '../../css/g/gyhn2rx9u.css';
import '../../css/t/t0r_9sbeh.css';
import '../../css/d/djpoe8q0c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="zpqeanbke"/><path class="mhc0t8j4j"/><path class="gyhn2rx9u"/><path class="t0r_9sbeh"/><path class="djpoe8q0c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:list-end"} {...others} />);
}

export default Component;
