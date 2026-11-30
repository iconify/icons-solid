import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bnw9sybzw.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="bnw9sybzw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:umami-logo-filled"} {...others} />);
}

export default Component;
