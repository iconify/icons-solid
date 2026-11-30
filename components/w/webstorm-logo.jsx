import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/riv4ovbzr.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="riv4ovbzr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:webstorm-logo"} {...others} />);
}

export default Component;
