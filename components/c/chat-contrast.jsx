import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/k_rs88b6d.css';
import '../../css/k/krf922bnc.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="k_rs88b6d"/><path class="krf922bnc"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:chat-contrast"} {...others} />);
}

export default Component;
