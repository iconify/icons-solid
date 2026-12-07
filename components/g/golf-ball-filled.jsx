import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/uko3ar4td.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="uko3ar4td"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:golf-ball-filled"} {...others} />);
}

export default Component;
