import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/p80d1ib6z.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="p80d1ib6z"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:heart-handshake"} {...others} />);
}

export default Component;
