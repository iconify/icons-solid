import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/ubduiwcde.css';
import '../../css/j/jfnke8bub.css';

const viewBox = {"width":720,"height":720};
const content = `<path class="ubduiwcde"/><path class="cls-1 jfnke8bub"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:whatsapp-dark"} {...others} />);
}

export default Component;
