import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fxwnb7vgp.css';
import '../../css/b/bopi9b9jn.css';
import '../../css/c/cijjbmato.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="fxwnb7vgp"/><circle class="bopi9b9jn"/><path class="cijjbmato"/><line x1="6.41" x2="10.25" y1="17.59" y2="13.75"/><line x1="13.75" x2="17.59" y1="10.25" y2="6.41"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:waypoint"} {...others} />);
}

export default Component;
