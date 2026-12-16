import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/r/rihno_u4i.css';
import '../../css/z/zz6dy3n6m.css';
import '../../css/s/s-qtfoaeq.css';
import '../../css/g/gl60j5anu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="rihno_u4i"/><path class="zz6dy3n6m"/><path class="s-qtfoaeq"/><path class="gl60j5anu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:hand-sanitizer"} {...others} />);
}

export default Component;
