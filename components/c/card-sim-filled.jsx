import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nup1b29er.css';
import '../../css/i/i2ikovb1i.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="nup1b29er"/><path clip-rule="evenodd" class="i2ikovb1i"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:card-sim-filled"} {...others} />);
}

export default Component;
