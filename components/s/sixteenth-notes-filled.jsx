import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/i3wvj6b7w.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="i3wvj6b7w"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:sixteenth-notes-filled"} {...others} />);
}

export default Component;
