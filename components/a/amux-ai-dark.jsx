import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/yhrqsqb3n.css';

const viewBox = {"width":120,"height":90};
const content = `<path class="yhrqsqb3n"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:amux-ai-dark"} {...others} />);
}

export default Component;
