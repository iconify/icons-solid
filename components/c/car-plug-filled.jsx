import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nheivtu0l.css';
import '../../css/v/v_nwa2baj.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="nheivtu0l"/><path clip-rule="evenodd" class="v_nwa2baj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:car-plug-filled"} {...others} />);
}

export default Component;
