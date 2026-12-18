import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgjjp7t-j.css';
import '../../css/p/pggpt2oen.css';
import '../../css/g/gmw0bq6mt.css';
import '../../css/x/x5_e3fbbk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="jgjjp7t-j"/><path class="pggpt2oen"/><circle class="gmw0bq6mt"/><path class="x5_e3fbbk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hi-res-audio"} {...others} />);
}

export default Component;
