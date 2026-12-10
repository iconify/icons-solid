import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cjagcdc1q.css';

const viewBox = {"width":256,"height":256};
const content = `<path class="cjagcdc1q"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:alarm-check-fill"} {...others} />);
}

export default Component;
