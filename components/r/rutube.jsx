import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/ph4-j7bom.css';
import '../../css/c/chz3t724v.css';
import '../../css/f/fblcyyqvf.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="ph4-j7bom"/><path class="chz3t724v"/><path class="fblcyyqvf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:rutube"} {...others} />);
}

export default Component;
