import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/awwt55bru.css';
import '../../css/m/mhso12ngf.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="awwt55bru"/><path class="mhso12ngf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:app-window-mac-minus-filled"} {...others} />);
}

export default Component;
