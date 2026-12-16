import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/c6o5ivwwz.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="c6o5ivwwz wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:hand-grab-gloss"} {...others} />);
}

export default Component;
