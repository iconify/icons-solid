import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y5vgbcb_s.css';
import '../../css/b/byr_s012a.css';
import '../../css/y/y3be85bnb.css';
import '../../css/w/wzlg6hxnl.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="y5vgbcb_s"/><path class="byr_s012a"/><path class="y3be85bnb"/><path class="wzlg6hxnl"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:gg-4x3"} {...others} />);
}

export default Component;
