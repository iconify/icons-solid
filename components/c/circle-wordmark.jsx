import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9b_tqett.css';
import '../../css/b/btohyhbdt.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="y9b_tqett"/><path class="btohyhbdt"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:circle-wordmark"} {...others} />);
}

export default Component;
