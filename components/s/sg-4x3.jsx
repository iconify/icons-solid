import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y5vgbcb_s.css';
import '../../css/h/hffwwyugn.css';
import '../../css/s/srw6wtwst.css';
import '../../css/o/olgb_3o_b.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="y5vgbcb_s"/><path class="hffwwyugn"/><path class="srw6wtwst"/><path class="olgb_3o_b"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:sg-4x3"} {...others} />);
}

export default Component;
