import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/i26qmccye.css';
import '../../css/q/q3k56obul.css';
import '../../css/s/sk3e4p2lr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="i26qmccye"/><path class="q3k56obul"/><path class="sk3e4p2lr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:shield-keyhole"} {...others} />);
}

export default Component;
