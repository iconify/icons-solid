import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n-f3bmeos.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="n-f3bmeos"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:cmake-logo"} {...others} />);
}

export default Component;
