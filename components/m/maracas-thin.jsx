import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/b6r5lgq_a.css';

const viewBox = {"width":256,"height":256};
const content = `<path class="b6r5lgq_a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:maracas-thin"} {...others} />);
}

export default Component;
