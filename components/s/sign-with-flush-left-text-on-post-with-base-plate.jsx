import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/x4on7mnsi.css';

const viewBox = {"width":15,"height":15};
const content = `<path class="x4on7mnsi"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pinhead:sign-with-flush-left-text-on-post-with-base-plate"} {...others} />);
}

export default Component;
