import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/ckug9kbjn.css';
import '../../css/v/v89pbbbak.css';
import '../../css/w/w3cjkmbfr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="ckug9kbjn"/><path class="v89pbbbak"/><path class="w3cjkmbfr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:wardrobe-duotone"} {...others} />);
}

export default Component;
