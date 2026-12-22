import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dqfmu4bdz.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="dqfmu4bdz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:bug-filled"} {...others} />);
}

export default Component;
