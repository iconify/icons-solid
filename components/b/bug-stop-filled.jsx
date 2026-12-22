import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/r2u1bfbdm.css';
import '../../css/a/avzylcczz.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="r2u1bfbdm"/><path class="avzylcczz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:bug-stop-filled"} {...others} />);
}

export default Component;
