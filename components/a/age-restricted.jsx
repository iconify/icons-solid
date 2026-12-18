import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/umvwo5bhw.css';
import '../../css/p/p0tbk3brl.css';
import '../../css/z/znuwjccbs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="umvwo5bhw"/><circle class="p0tbk3brl"/><circle class="znuwjccbs"/><line x1="15.75" x2="20.25" y1="12" y2="12"/><line x1="18" x2="18" y1="9.75" y2="14.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:age-restricted"} {...others} />);
}

export default Component;
