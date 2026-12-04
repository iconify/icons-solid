import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/f_3v8vbbp.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="f_3v8vbbp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:itchio-wordmark"} {...others} />);
}

export default Component;
