import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vaz6pua7e.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="vaz6pua7e"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:square-text-align-top-center-filled"} {...others} />);
}

export default Component;
