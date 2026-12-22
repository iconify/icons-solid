import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/q96m5-bia.css';
import '../../css/s/syh4mcczy.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="q96m5-bia"/><path clip-rule="evenodd" class="syh4mcczy"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:wardrobe-filled"} {...others} />);
}

export default Component;
