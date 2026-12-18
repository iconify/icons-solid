import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/ab3y9hnoq.css';
import '../../css/x/x_xzlybwj.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ab3y9hnoq"/><path class="x_xzlybwj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:cloud-sun-contrast"} {...others} />);
}

export default Component;
