import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/b7k8fibte.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="b7k8fibte"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:tick-circle-bold"} {...others} />);
}

export default Component;
