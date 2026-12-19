import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qh2zg31xj.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="qh2zg31xj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:square-circle-cross-line"} {...others} />);
}

export default Component;
