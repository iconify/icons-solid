import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nkbe0hbjr.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="nkbe0hbjr wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:clover-gloss"} {...others} />);
}

export default Component;
