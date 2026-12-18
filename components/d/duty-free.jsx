import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/ukg-n4b5n.css';
import '../../css/k/kwya4xbxg.css';
import '../../css/r/rqh6smbrw.css';
import '../../css/i/iydqbxlni.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ukg-n4b5n"/><path class="kwya4xbxg"/><circle class="rqh6smbrw"/><circle class="iydqbxlni"/><line x1="15" x2="9" y1="11.75" y2="17.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:duty-free"} {...others} />);
}

export default Component;
