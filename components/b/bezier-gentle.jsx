import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/a6e-7qk8b.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="a6e-7qk8b"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:bezier-gentle"} {...others} />);
}

export default Component;
