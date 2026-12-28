import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xv3e-4ber.css';
import '../../css/j/j1u60nbth.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="xv3e-4ber"/><path class="j1u60nbth"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:search-plus-filled"} {...others} />);
}

export default Component;
