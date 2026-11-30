import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/oxw12d7_p.css';
import '../../css/x/xmv672o5e.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="oxw12d7_p"/><path class="xmv672o5e"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:train-high-speed-filled"} {...others} />);
}

export default Component;
