import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/r70pcccyp.css';

const viewBox = {"width":1252,"height":757.78};
const content = `<path class="r70pcccyp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:docker-new-light"} {...others} />);
}

export default Component;
