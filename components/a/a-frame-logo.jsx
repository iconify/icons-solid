import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rax28z19p.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="rax28z19p"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:a-frame-logo"} {...others} />);
}

export default Component;
