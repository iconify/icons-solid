import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/a/aj8cpgb9p.css';
import '../../css/i/iczcld59m.css';
import '../../css/n/nxqd5ac_w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="aj8cpgb9p"/><path class="iczcld59m"/><path class="nxqd5ac_w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:arrow-right-left"} {...others} />);
}

export default Component;
