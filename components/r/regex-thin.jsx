import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bpg8nhuer.css';

const viewBox = {"width":256,"height":256};
const content = `<path class="bpg8nhuer"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:regex-thin"} {...others} />);
}

export default Component;
