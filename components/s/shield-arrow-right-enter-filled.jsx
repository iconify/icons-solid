import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zfpe-xr-p.css';
import '../../css/j/jpq709bzp.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="zfpe-xr-p"/><path class="jpq709bzp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:shield-arrow-right-enter-filled"} {...others} />);
}

export default Component;
