import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mh25sccbi.css';
import '../../css/a/aqhngjluo.css';
import '../../css/u/u_3vuqk7x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="mh25sccbi"/><path class="aqhngjluo"/><path class="u_3vuqk7x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:merge"} {...others} />);
}

export default Component;
