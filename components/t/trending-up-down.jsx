import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rfmg5byfu.css';
import '../../css/w/wq7v63kou.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="rfmg5byfu wm-k"/><path class="wm-a wq7v63kou"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:trending-up-down"} {...others} />);
}

export default Component;
