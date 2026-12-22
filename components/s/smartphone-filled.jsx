import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/x7x-0ab3h.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="x7x-0ab3h"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:smartphone-filled"} {...others} />);
}

export default Component;
