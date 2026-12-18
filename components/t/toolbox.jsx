import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/i95wl6bkb.css';
import '../../css/o/oa8o2xs3y.css';
import '../../css/o/ocuedbb5b.css';
import '../../css/a/aehm00bmi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="i95wl6bkb"/><path class="oa8o2xs3y"/><path class="ocuedbb5b"/><path class="aehm00bmi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:toolbox"} {...others} />);
}

export default Component;
