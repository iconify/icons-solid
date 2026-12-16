import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/ezn_jbc-b.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ezn_jbc-b"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:drafting-compass-gloss"} {...others} />);
}

export default Component;
