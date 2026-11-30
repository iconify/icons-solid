import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/ehek7bc_m.css';
import '../../css/l/leynh6bhp.css';
import '../../css/g/gzo1x4baw.css';
import '../../css/n/ng9go3bqb.css';
import '../../css/u/u823j68pp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ehek7bc_m"/><path class="leynh6bhp"/><path class="gzo1x4baw"/><path class="ng9go3bqb"/><path class="u823j68pp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:armchair-filled"} {...others} />);
}

export default Component;
