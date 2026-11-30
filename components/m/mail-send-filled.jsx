import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t7hd8878l.css';
import '../../css/a/a0ocrlbvc.css';
import '../../css/z/zc_h-6bbl.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="t7hd8878l"/><path class="a0ocrlbvc"/><path class="zc_h-6bbl"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:mail-send-filled"} {...others} />);
}

export default Component;
