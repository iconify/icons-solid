import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/mt6noub5x.css';

const viewBox = {"width":256,"height":256};
const content = `<path class="mt6noub5x"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:saxophone-bold"} {...others} />);
}

export default Component;
