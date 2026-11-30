import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jcd4_tbjh.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="jcd4_tbjh"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:istio-logo"} {...others} />);
}

export default Component;
