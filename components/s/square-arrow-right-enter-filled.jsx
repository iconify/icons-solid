import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/ksy67db9a.css';
import '../../css/r/rm5nr-iej.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ksy67db9a"/><path class="rm5nr-iej"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:square-arrow-right-enter-filled"} {...others} />);
}

export default Component;
