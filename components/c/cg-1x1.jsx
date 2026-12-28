import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wvokx1b-u.css';
import '../../css/i/ift56jbuy.css';
import '../../css/q/qkf5tpi1j.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="wvokx1b-u"/><path class="ift56jbuy"/><path class="qkf5tpi1j"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:cg-1x1"} {...others} />);
}

export default Component;
