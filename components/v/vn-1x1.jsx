import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/chf246yyk.css';
import '../../css/f/fv0t0mo0z.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="chf246yyk"/><path class="fv0t0mo0z"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:vn-1x1"} {...others} />);
}

export default Component;
