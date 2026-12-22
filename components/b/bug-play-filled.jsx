import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/ch252ccqw.css';
import '../../css/u/u8_bdypqi.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ch252ccqw"/><path class="u8_bdypqi"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:bug-play-filled"} {...others} />);
}

export default Component;
