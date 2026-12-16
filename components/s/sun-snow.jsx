import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/b/bmnezxlyp.css';
import '../../css/p/pd40ns_0k.css';
import '../../css/f/f0-1j9kvs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="bmnezxlyp"/><path class="pd40ns_0k"/><path class="f0-1j9kvs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:sun-snow"} {...others} />);
}

export default Component;
