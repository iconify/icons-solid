import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/g/gylb6gm8t.css';
import '../../css/d/d-qokc-ki.css';
import '../../css/i/ik__1zb7z.css';
import '../../css/g/g1r535bnx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="gylb6gm8t wm-shadow"/><path class="d-qokc-ki wm-shadow"/><path class="ik__1zb7z"/><path class="g1r535bnx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:list-video"} {...others} />);
}

export default Component;
