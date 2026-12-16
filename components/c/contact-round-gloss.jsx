import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/pf_m4mloo.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="pf_m4mloo"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:contact-round-gloss"} {...others} />);
}

export default Component;
