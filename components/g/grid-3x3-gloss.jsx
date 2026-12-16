import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y0e3z5bxu.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="y0e3z5bxu"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:grid-3x3-gloss"} {...others} />);
}

export default Component;
