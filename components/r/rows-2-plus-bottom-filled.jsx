import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tqt1zlicz.css';
import '../../css/u/u9lkcvp8c.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="tqt1zlicz"/><path class="u9lkcvp8c"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:rows-2-plus-bottom-filled"} {...others} />);
}

export default Component;
