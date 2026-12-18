import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zr9vd4-ii.css';
import '../../css/l/l49xpyboi.css';
import '../../css/c/cp9xwlb0z.css';
import '../../css/o/oc1yg9btx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="zr9vd4-ii"><path class="l49xpyboi"/><path class="cp9xwlb0z"/></g><path class="oc1yg9btx"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:sparkle-ai-01-duo-solid"} {...others} />);
}

export default Component;
