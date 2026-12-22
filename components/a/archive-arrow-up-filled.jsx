import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cfwpqsuid.css';
import '../../css/q/qoun3rzlt.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="cfwpqsuid"/><path class="qoun3rzlt"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:archive-arrow-up-filled"} {...others} />);
}

export default Component;
