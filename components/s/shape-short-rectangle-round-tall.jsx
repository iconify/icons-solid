import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zqkhjkl7l.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="zqkhjkl7l"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:shape-short-rectangle-round-tall"} {...others} />);
}

export default Component;
