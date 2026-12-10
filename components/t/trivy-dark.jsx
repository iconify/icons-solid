import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nnkom2bzk.css';
import '../../css/h/h985q4e5s.css';
import '../../css/y/y-2hqob5d.css';
import '../../css/g/g5ydc0bii.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="nnkom2bzk"/><path class="h985q4e5s"/><path class="y-2hqob5d"/><path class="g5ydc0bii"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:trivy-dark"} {...others} />);
}

export default Component;
