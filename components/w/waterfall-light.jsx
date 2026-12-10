import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/ssp7_rbfd.css';

const viewBox = {"width":256,"height":256};
const content = `<path class="ssp7_rbfd"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:waterfall-light"} {...others} />);
}

export default Component;
