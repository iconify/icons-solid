import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/u1j7nzxiw.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="u1j7nzxiw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:authentik-logo"} {...others} />);
}

export default Component;
