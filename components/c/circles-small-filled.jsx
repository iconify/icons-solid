import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/winswachv.css';
import '../../css/d/dv-8u_pru.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="winswachv"/><path class="dv-8u_pru"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:circles-small-filled"} {...others} />);
}

export default Component;
