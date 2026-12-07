import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xej7ubc6q.css';
import '../../css/l/llhfdibpa.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="xej7ubc6q"/><path clip-rule="evenodd" class="llhfdibpa"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:shuttlecock-filled"} {...others} />);
}

export default Component;
