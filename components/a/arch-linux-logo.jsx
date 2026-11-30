import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bdf6p046i.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="bdf6p046i"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:arch-linux-logo"} {...others} />);
}

export default Component;
