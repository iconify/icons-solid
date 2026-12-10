import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n5k0g7bwj.css';

const viewBox = {"width":256,"height":256};
const content = `<path class="n5k0g7bwj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:folder-simple-clock-fill"} {...others} />);
}

export default Component;
