import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pejvi_t2c.css';
import '../../css/b/bxa1b1bso.css';
import '../../css/v/vpt066koo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="pejvi_t2c"/><path class="bxa1b1bso"/><path class="vpt066koo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:gallery-horizontal-end"} {...others} />);
}

export default Component;
