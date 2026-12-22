import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tbg_06b7k.css';
import '../../css/v/vnch8rb9b.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="tbg_06b7k"/><path class="vnch8rb9b"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:party-popper-filled"} {...others} />);
}

export default Component;
