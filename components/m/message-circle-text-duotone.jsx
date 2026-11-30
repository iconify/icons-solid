import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/y_0803bnr.css';
import '../../css/n/n_sq8uh7x.css';
import '../../css/t/twav53byr.css';
import '../../css/y/ymqlmabed.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="y_0803bnr"/><path class="y_0803bnr"/><path class="n_sq8uh7x"/><path class="twav53byr"/><path class="ymqlmabed"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:message-circle-text-duotone"} {...others} />);
}

export default Component;
