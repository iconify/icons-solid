import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/w9x6f9p9d.css';
import '../../css/a/avzylcczz.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="w9x6f9p9d"/><path class="avzylcczz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:bug-stop-filled"} {...others} />);
}

export default Component;
