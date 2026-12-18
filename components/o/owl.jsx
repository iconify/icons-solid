import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gxvrxmjhs.css';
import '../../css/v/v7bqa65xx.css';
import '../../css/s/se87bac5g.css';
import '../../css/f/f5v1ucctw.css';
import '../../css/g/gahz6ybea.css';
import '../../css/g/gn-nnmhht.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gxvrxmjhs"/><circle class="v7bqa65xx"/><circle class="se87bac5g"/><circle class="f5v1ucctw"/><circle class="gahz6ybea"/><path class="gn-nnmhht"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:owl"} {...others} />);
}

export default Component;
