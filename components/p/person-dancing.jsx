import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/i/i2uppq5iu.css';
import '../../css/x/x0d1-cb_u.css';
import '../../css/q/qgay057ig.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="i2uppq5iu"/><path class="x0d1-cb_u"/><path class="qgay057ig"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:person-dancing"} {...others} />);
}

export default Component;
