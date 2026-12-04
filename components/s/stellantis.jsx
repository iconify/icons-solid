import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d62rfr6qe.css';

const viewBox = {"width":1180.5,"height":250};
const content = `<path class="d62rfr6qe"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:stellantis"} {...others} />);
}

export default Component;
