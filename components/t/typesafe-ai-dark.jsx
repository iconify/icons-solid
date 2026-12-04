import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/k5y_holpr.css';

const viewBox = {"width":102.6,"height":144};
const content = `<path clip-rule="evenodd" class="k5y_holpr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:typesafe-ai-dark"} {...others} />);
}

export default Component;
