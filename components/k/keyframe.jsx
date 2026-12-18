import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/r8j1gn9qv.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="r8j1gn9qv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:keyframe"} {...others} />);
}

export default Component;
