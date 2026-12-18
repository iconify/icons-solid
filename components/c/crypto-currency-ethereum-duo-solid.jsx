import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/f886z5bhy.css';
import '../../css/y/yusqf1ftf.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="f886z5bhy"/><path class="yusqf1ftf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:crypto-currency-ethereum-duo-solid"} {...others} />);
}

export default Component;
