import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/b_xr6bbhg.css';
import '../../css/y/yydnv8u2g.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="b_xr6bbhg"/><path class="yydnv8u2g"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:columns-2-plus-right-filled"} {...others} />);
}

export default Component;
