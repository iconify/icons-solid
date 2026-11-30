import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xj89fg-ll.css';
import '../../css/a/aiktpkdyu.css';
import '../../css/e/e5pewabxf.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="xj89fg-ll"/><path class="aiktpkdyu"/><path class="e5pewabxf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:cohere"} {...others} />);
}

export default Component;
