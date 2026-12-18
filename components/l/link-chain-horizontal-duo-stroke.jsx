import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/ppag8p7bm.css';
import '../../css/y/yg5l9nbgi.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ppag8p7bm"/><path class="yg5l9nbgi"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:link-chain-horizontal-duo-stroke"} {...others} />);
}

export default Component;
