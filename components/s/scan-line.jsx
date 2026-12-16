import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/i/in1hu37io.css';
import '../../css/b/b61qlwxgh.css';
import '../../css/a/aav2kvbjm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="in1hu37io wm-shadow"/><path class="b61qlwxgh wm-shadow"/><path class="aav2kvbjm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:scan-line"} {...others} />);
}

export default Component;
