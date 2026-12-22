import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/z1j3od-mj.css';
import '../../css/v/vswu71b9t.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="z1j3od-mj"/><path class="vswu71b9t"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:calendar-arrow-up-filled"} {...others} />);
}

export default Component;
