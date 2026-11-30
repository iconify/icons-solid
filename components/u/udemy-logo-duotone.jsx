import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/opv90h0ee.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="opv90h0ee"/><path class="opv90h0ee"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:udemy-logo-duotone"} {...others} />);
}

export default Component;
