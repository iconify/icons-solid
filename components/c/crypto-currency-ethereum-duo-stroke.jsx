import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bkbd6gbrr.css';
import '../../css/p/pd6e0tbfj.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="bkbd6gbrr"/><path class="pd6e0tbfj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:crypto-currency-ethereum-duo-stroke"} {...others} />);
}

export default Component;
