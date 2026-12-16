import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/oce7a78sg.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="oce7a78sg wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:hand-metal-gloss"} {...others} />);
}

export default Component;
