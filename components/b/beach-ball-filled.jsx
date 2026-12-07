import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cj2s3ubwk.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="cj2s3ubwk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:beach-ball-filled"} {...others} />);
}

export default Component;
