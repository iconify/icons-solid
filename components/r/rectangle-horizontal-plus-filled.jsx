import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/whx53_emw.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="whx53_emw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:rectangle-horizontal-plus-filled"} {...others} />);
}

export default Component;
