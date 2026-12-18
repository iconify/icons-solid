import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/fbfm75bxm.css';
import '../../css/c/c4_o6b0hs.css';
import '../../css/q/q2xzxz7-j.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="fbfm75bxm"/><path class="c4_o6b0hs"/><path class="q2xzxz7-j"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:user-love-heart-duo-solid"} {...others} />);
}

export default Component;
