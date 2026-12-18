import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zh_xebbcb.css';
import '../../css/q/qe3aczbcu.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="zh_xebbcb"/><path class="qe3aczbcu"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:crypto-currency-ethereum"} {...others} />);
}

export default Component;
