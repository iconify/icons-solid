import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bm6_e_bxc.css';
import '../../css/d/dyag8u0fr.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="bm6_e_bxc"/><path class="dyag8u0fr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:apachesolr-wordmark"} {...others} />);
}

export default Component;
