import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/t/towfugbyt.css';
import '../../css/g/g4nsuybrh.css';
import '../../css/p/pc6uotc-e.css';
import '../../css/x/xe-_1__2y.css';
import '../../css/e/el4b7tbtn.css';
import '../../css/c/cg7cmgbcc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="towfugbyt"/><path class="g4nsuybrh"/><path class="pc6uotc-e"/><path class="xe-_1__2y"/><path class="el4b7tbtn"/><path class="cg7cmgbcc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:unlink"} {...others} />);
}

export default Component;
