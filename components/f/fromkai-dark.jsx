import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zjc8k9bri.css';

const viewBox = {"width":830.07,"height":530.62};
const content = `<path class="zjc8k9bri"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:fromkai-dark"} {...others} />);
}

export default Component;
