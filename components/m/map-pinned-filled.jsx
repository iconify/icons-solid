import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n7i7fjbvi.css';
import '../../css/i/iztq0oz9j.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="n7i7fjbvi"/><path clip-rule="evenodd" class="iztq0oz9j"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:map-pinned-filled"} {...others} />);
}

export default Component;
