import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y5vgbcb_s.css';
import '../../css/h/hedzgfzpk.css';
import '../../css/t/t2k7_532k.css';
import '../../css/p/pjiexb_ak.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="y5vgbcb_s"/><path class="hedzgfzpk"/><path class="t2k7_532k"/><path class="pjiexb_ak"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:mh-4x3"} {...others} />);
}

export default Component;
