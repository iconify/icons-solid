import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/v/vpc6-xbpu.css';
import '../../css/z/z2cxa088n.css';
import '../../css/g/gl3oy8tbp.css';
import '../../css/y/y3zds5ink.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="vpc6-xbpu"/><path class="z2cxa088n"/><path class="gl3oy8tbp"/><path class="y3zds5ink"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:file-input"} {...others} />);
}

export default Component;
