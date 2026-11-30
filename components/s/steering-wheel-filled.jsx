import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/ew_mxbbpo.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="ew_mxbbpo"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:steering-wheel-filled"} {...others} />);
}

export default Component;
