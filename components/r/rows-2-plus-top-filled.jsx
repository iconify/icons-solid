import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/te7df1bse.css';
import '../../css/z/z-0200b-u.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="te7df1bse"/><path class="z-0200b-u"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:rows-2-plus-top-filled"} {...others} />);
}

export default Component;
