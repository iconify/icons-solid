import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/l/l99dz-pzz.css';
import '../../css/g/gt74wnxbp.css';
import '../../css/f/ffau4vb3i.css';
import '../../css/e/eno2_3lri.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="l99dz-pzz wm-shadow"/><path class="gt74wnxbp wm-shadow"/><path class="ffau4vb3i"/><path class="eno2_3lri"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:gem"} {...others} />);
}

export default Component;
