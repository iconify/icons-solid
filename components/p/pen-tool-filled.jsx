import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n1mt82g7c.css';
import '../../css/g/gcar1gbie.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="n1mt82g7c"/><path class="gcar1gbie"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:pen-tool-filled"} {...others} />);
}

export default Component;
