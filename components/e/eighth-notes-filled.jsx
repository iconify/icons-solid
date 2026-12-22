import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qwbq8j6lx.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="qwbq8j6lx"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:eighth-notes-filled"} {...others} />);
}

export default Component;
