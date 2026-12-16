import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/ra3v-3bip.css';
import '../../css/o/o64ibpbki.css';
import '../../css/e/ekb3pxpsx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ra3v-3bip"/><path class="o64ibpbki wm-a"/><path class="ekb3pxpsx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:rugby-duo"} {...others} />);
}

export default Component;
