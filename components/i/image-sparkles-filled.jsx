import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zduarrb-n.css';
import '../../css/i/ieo7dwo4b.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="zduarrb-n"/><path class="ieo7dwo4b"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:image-sparkles-filled"} {...others} />);
}

export default Component;
