import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7npy0bou.css';

const viewBox = {"width":32,"height":40};
const content = `<path class="j7npy0bou"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:rolls-royce-motor-cars"} {...others} />);
}

export default Component;
