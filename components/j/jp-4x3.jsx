import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y5vgbcb_s.css';
import '../../css/s/shk8m3z3t.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="y5vgbcb_s"/><circle class="shk8m3z3t"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:jp-4x3"} {...others} />);
}

export default Component;
