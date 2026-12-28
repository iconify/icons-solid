import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/q8f8-6l3z.css';
import '../../css/m/m35s4eact.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="q8f8-6l3z"/><path class="m35s4eact"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:testcafe-wordmark"} {...others} />);
}

export default Component;
