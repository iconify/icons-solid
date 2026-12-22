import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cud023o3i.css';
import '../../css/h/h76-i1bxp.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="cud023o3i"/><path class="h76-i1bxp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:list-clock-filled"} {...others} />);
}

export default Component;
