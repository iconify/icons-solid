import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/r_b7v4svk.css';

const viewBox = {"width":256,"height":256};
const content = `<path class="r_b7v4svk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:line-weight-fill"} {...others} />);
}

export default Component;
