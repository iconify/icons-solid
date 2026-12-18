import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dtdy59spg.css';
import '../../css/s/s0vg9ac4a.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="dtdy59spg"/><path class="s0vg9ac4a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:thumb-reaction-dislike-duo-stroke"} {...others} />);
}

export default Component;
