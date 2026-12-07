import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/r1a5gjm9v.css';
import '../../css/m/myq6p4b6c.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="r1a5gjm9v"/><path class="myq6p4b6c"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:tennis-ball-filled"} {...others} />);
}

export default Component;
