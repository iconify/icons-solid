import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fb2ngd4wa.css';
import '../../css/j/j58qcnbgd.css';
import '../../css/c/c-ef0jbrz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="fb2ngd4wa"/><path class="j58qcnbgd"/><path class="c-ef0jbrz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:hot-air-balloon"} {...others} />);
}

export default Component;
