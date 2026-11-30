import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/sovm8ibpp.css';
import '../../css/d/d7a_ede9h.css';
import '../../css/g/gtklzcyuo.css';
import '../../css/e/e4mo_8b_s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="sovm8ibpp"/><path class="d7a_ede9h"/><path class="gtklzcyuo"/><path class="e4mo_8b_s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:gallery-vertical-filled"} {...others} />);
}

export default Component;
