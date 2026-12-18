import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/r9psgzbtf.css';
import '../../css/z/zsof1lw4z.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="r9psgzbtf"/><path class="zsof1lw4z"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:crypto-currency-solana-duo-solid"} {...others} />);
}

export default Component;
