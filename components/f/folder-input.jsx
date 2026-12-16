import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/u/u-k3uceih.css';
import '../../css/k/kemmnr5_h.css';
import '../../css/h/hrzn1p6kr.css';
import '../../css/z/zqpkgrgzq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="u-k3uceih wm-shadow"/><path class="kemmnr5_h wm-shadow"/><path class="hrzn1p6kr"/><path class="zqpkgrgzq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:folder-input"} {...others} />);
}

export default Component;
