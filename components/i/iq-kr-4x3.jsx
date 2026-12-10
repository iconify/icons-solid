import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y5vgbcb_s.css';
import '../../css/d/djwgv3hmn.css';
import '../../css/s/shq7febsc.css';
import '../../css/b/b-t2xgqwt.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="y5vgbcb_s"/><path class="djwgv3hmn"/><path class="shq7febsc"/><path class="b-t2xgqwt"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:iq-kr-4x3"} {...others} />);
}

export default Component;
