import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/yb00bubtv.css';
import '../../css/v/vpgnnyb5l.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="yb00bubtv"/><path class="vpgnnyb5l"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:image-exclamation-point-filled"} {...others} />);
}

export default Component;
