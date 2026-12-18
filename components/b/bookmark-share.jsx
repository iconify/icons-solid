import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/f1bd6tb4h.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="f1bd6tb4h"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bookmark-share"} {...others} />);
}

export default Component;
