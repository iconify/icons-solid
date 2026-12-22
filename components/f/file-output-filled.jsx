import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wqvt-8b-n.css';
import '../../css/p/p4y7o9-wg.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wqvt-8b-n"/><path class="p4y7o9-wg"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:file-output-filled"} {...others} />);
}

export default Component;
