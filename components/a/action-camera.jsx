import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/v9chr6b1n.css';
import '../../css/k/k1_-n74ql.css';
import '../../css/f/f1gyj31uu.css';
import '../../css/w/w9dd0tp8i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="v9chr6b1n"/><circle class="k1_-n74ql"/><circle class="f1gyj31uu"/><line x1="15.75" x2="17.75" y1="14.5" y2="14.5"/><path class="w9dd0tp8i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:action-camera"} {...others} />);
}

export default Component;
