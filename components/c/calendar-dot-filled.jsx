import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/ba4ks1gjb.css';
import '../../css/v/vfr7rxafb.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ba4ks1gjb"/><path class="vfr7rxafb"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:calendar-dot-filled"} {...others} />);
}

export default Component;
