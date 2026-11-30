import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y45dbcblq.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/h0j22hbdp.css';
import '../../css/e/efo6l1bxv.css';
import '../../css/a/a3lcwhy9p.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="secondary y45dbcblq"/><g class="dt0cm9dhy primary"><path class="h0j22hbdp"/><path class="efo6l1bxv"/><path class="a3lcwhy9p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:type-on-path-duo"} {...others} />);
}

export default Component;
