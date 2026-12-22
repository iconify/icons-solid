import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nyxid_5do.css';
import '../../css/y/ypy968biv.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="nyxid_5do"/><path class="ypy968biv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:cloud-download-filled"} {...others} />);
}

export default Component;
