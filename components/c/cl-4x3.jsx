import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y5vgbcb_s.css';
import '../../css/r/rfq28m8wg.css';
import '../../css/l/lju2xjr2g.css';
import '../../css/c/c9fnpsbop.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="y5vgbcb_s"/><path class="rfq28m8wg"/><path class="lju2xjr2g"/><path class="c9fnpsbop"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:cl-4x3"} {...others} />);
}

export default Component;
