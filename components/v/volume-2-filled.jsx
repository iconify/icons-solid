import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wni9b1baj.css';
import '../../css/o/o_7eafbef.css';
import '../../css/n/n-89eby9a.css';
import '../../css/a/acixghbyt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="wni9b1baj"/><path class="o_7eafbef"/><path class="n-89eby9a"/><path class="acixghbyt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:volume-2-filled"} {...others} />);
}

export default Component;
