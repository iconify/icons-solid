import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jtdu9dh0m.css';
import '../../css/c/c3qrg4bbr.css';
import '../../css/y/yhq-9aczm.css';
import '../../css/o/og-c-8hch.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="jtdu9dh0m"/><path class="c3qrg4bbr"/><path class="yhq-9aczm"/><path class="og-c-8hch"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:letter-r-duotone"} {...others} />);
}

export default Component;
