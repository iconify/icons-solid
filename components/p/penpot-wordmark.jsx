import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/pel9nib-q.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="pel9nib-q"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:penpot-wordmark"} {...others} />);
}

export default Component;
