import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/ait3ijxow.css';
import '../../css/e/exothjbwp.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ait3ijxow"/><path class="exothjbwp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:monitor-smartphone-filled"} {...others} />);
}

export default Component;
