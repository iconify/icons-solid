import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/m-uuksb5b.css';
import '../../css/u/ud73-wbfy.css';

const viewBox = {"width":720,"height":720};
const content = `<path class="m-uuksb5b"/><path class="cls-1 ud73-wbfy"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:whatsapp-light"} {...others} />);
}

export default Component;
