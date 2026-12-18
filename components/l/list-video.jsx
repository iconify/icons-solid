import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/onfzao37n.css';
import '../../css/h/hz7yoem3i.css';
import '../../css/c/cs_7ljk8p.css';
import '../../css/l/la_5fsbiu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="onfzao37n"/><path class="hz7yoem3i"/><path class="cs_7ljk8p"/><path class="la_5fsbiu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:list-video"} {...others} />);
}

export default Component;
