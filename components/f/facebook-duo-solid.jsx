import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rr62cmhnm.css';
import '../../css/k/kcp8j2ngq.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="rr62cmhnm"/><path class="kcp8j2ngq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:facebook-duo-solid"} {...others} />);
}

export default Component;
