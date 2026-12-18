import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/iy27wb4ez.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="iy27wb4ez"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:kloudkit-portico-light"} {...others} />);
}

export default Component;
