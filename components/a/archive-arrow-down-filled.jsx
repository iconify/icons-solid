import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gd1k4rbqr.css';
import '../../css/h/h8o_l4bqk.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="gd1k4rbqr"/><path class="h8o_l4bqk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:archive-arrow-down-filled"} {...others} />);
}

export default Component;
