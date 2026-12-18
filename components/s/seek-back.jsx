import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m-gv-dx8u.css';
import '../../css/x/x5_1qgbgk.css';
import '../../css/b/b9pgbwb8f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="m-gv-dx8u"/><path class="x5_1qgbgk"/><rect class="b9pgbwb8f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:seek-back"} {...others} />);
}

export default Component;
