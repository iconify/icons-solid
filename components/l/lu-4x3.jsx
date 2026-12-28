import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lyroak62h.css';
import '../../css/d/dwdj3_b_r.css';
import '../../css/z/z8ps-b1jm.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="lyroak62h"/><path class="dwdj3_b_r"/><path class="z8ps-b1jm"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:lu-4x3"} {...others} />);
}

export default Component;
