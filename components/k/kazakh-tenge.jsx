import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/o8adkomvn.css';
import '../../css/i/ivc0p9bus.css';
import '../../css/f/f8gsx7b5s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="o8adkomvn"/><path class="ivc0p9bus"/><path class="f8gsx7b5s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:kazakh-tenge"} {...others} />);
}

export default Component;
