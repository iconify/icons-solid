import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/ng8pqtbyg.css';
import '../../css/m/mhso12ngf.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="ng8pqtbyg"/><path class="mhso12ngf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:app-window-minus-filled"} {...others} />);
}

export default Component;
