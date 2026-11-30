import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vn_6i3k5b.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="vn_6i3k5b"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:haskell-logo-filled"} {...others} />);
}

export default Component;
