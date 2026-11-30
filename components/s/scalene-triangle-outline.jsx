import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/q3td4qdsi.css';

const viewBox = {"width":15,"height":15};
const content = `<path class="q3td4qdsi"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pinhead:scalene-triangle-outline"} {...others} />);
}

export default Component;
