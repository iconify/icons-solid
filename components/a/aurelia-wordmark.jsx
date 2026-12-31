import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/x1ucn0bvj.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="x1ucn0bvj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon-plain:aurelia-wordmark"} {...others} />);
}

export default Component;
