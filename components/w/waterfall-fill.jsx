import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/f3uwrz6uf.css';

const viewBox = {"width":256,"height":256};
const content = `<path class="f3uwrz6uf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:waterfall-fill"} {...others} />);
}

export default Component;
