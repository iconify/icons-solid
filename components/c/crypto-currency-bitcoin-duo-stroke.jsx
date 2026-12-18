import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ilg8zst8k.css';
import '../../css/j/jt72c2bga.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ilg8zst8k"/><path class="jt72c2bga"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:crypto-currency-bitcoin-duo-stroke"} {...others} />);
}

export default Component;
