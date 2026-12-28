import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rp7hhubqq.css';
import '../../css/r/rcdbsx65i.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="rp7hhubqq"/><path class="rcdbsx65i"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:testcafe"} {...others} />);
}

export default Component;
