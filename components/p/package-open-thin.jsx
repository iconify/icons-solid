import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/b7xqqrb5v.css';

const viewBox = {"width":256,"height":256};
const content = `<path class="b7xqqrb5v"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:package-open-thin"} {...others} />);
}

export default Component;
