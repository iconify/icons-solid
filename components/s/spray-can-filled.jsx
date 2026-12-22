import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n5i5n8bfa.css';
import '../../css/i/i3plw6b9j.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="n5i5n8bfa"/><path class="i3plw6b9j"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:spray-can-filled"} {...others} />);
}

export default Component;
