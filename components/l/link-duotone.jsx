import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/z4k_ilhqp.css';
import '../../css/e/e12cvnwny.css';
import '../../css/m/m2bg69b8m.css';
import '../../css/o/ousugemag.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="z4k_ilhqp"/><path class="e12cvnwny"/><path class="m2bg69b8m"/><path class="ousugemag"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:link-duotone"} {...others} />);
}

export default Component;
