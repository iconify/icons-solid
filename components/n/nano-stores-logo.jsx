import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/mats-ttoj.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="mats-ttoj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:nano-stores-logo"} {...others} />);
}

export default Component;
