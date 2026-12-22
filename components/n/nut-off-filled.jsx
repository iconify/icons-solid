import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/g0i02ub4c.css';
import '../../css/y/ylrsvtbio.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="g0i02ub4c"/><path class="ylrsvtbio"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:nut-off-filled"} {...others} />);
}

export default Component;
