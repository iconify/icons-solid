import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/ha152abug.css';
import '../../css/p/ps4wdvips.css';
import '../../css/a/aubvfdc2j.css';
import '../../css/u/uvuawc9ke.css';
import '../../css/m/mdu-i8bzt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ha152abug"/><path class="ps4wdvips"/><path class="aubvfdc2j"/><path class="uvuawc9ke"/><path class="mdu-i8bzt"/><path class="ha152abug"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:ribbon-duotone"} {...others} />);
}

export default Component;
