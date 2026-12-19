import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/kl0_6nbsd.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="kl0_6nbsd"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:rectangle-tall-music"} {...others} />);
}

export default Component;
