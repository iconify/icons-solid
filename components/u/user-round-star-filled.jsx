import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jtixnbbza.css';
import '../../css/d/dnossusjh.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="jtixnbbza"/><path class="dnossusjh"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:user-round-star-filled"} {...others} />);
}

export default Component;
