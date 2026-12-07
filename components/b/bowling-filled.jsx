import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/w15ww4mwx.css';
import '../../css/u/uxuy90b5w.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="w15ww4mwx"/><path class="uxuy90b5w"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:bowling-filled"} {...others} />);
}

export default Component;
