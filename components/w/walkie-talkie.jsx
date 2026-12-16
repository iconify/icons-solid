import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/x/xv-h1lbnu.css';
import '../../css/o/obbcp5bix.css';
import '../../css/s/s-zfljbmw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="xv-h1lbnu"/><path class="obbcp5bix"/><path class="s-zfljbmw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:walkie-talkie"} {...others} />);
}

export default Component;
