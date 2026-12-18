import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/kbdpb2-ln.css';
import '../../css/e/e0agzo0rg.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="kbdpb2-ln"/><path class="e0agzo0rg"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:credit-card-duo-solid"} {...others} />);
}

export default Component;
