import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wx93awbad.css';
import '../../css/j/j9cq07bii.css';
import '../../css/d/dfqtc1n2r.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="wx93awbad"/><path class="j9cq07bii"/><path class="dfqtc1n2r"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:bf-4x3"} {...others} />);
}

export default Component;
