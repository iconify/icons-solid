import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/kjmmp5e5y.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="kjmmp5e5y"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:house-crack-ground-filled"} {...others} />);
}

export default Component;
