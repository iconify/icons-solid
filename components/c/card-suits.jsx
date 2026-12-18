import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hxfo5v4iw.css';
import '../../css/n/nqfk5pjdz.css';
import '../../css/x/xfuncqbbl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hxfo5v4iw"/><path class="nqfk5pjdz"/><path class="xfuncqbbl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:card-suits"} {...others} />);
}

export default Component;
