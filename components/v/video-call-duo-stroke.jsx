import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bzds2mnpm.css';
import '../../css/e/eu1wpcb6n.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="bzds2mnpm"/><path class="eu1wpcb6n"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:video-call-duo-stroke"} {...others} />);
}

export default Component;
