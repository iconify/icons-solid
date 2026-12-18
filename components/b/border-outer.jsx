import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/v6kxe8b5f.css';
import '../../css/t/tnwjwpd9h.css';
import '../../css/a/at6v2z1pt.css';
import '../../css/k/k5cuun4bu.css';
import '../../css/f/f19t7-6vf.css';
import '../../css/u/u-h1a0bzr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="v6kxe8b5f"/><circle class="tnwjwpd9h"/><circle class="at6v2z1pt"/><circle class="k5cuun4bu"/><circle class="f19t7-6vf"/><circle class="u-h1a0bzr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:border-outer"} {...others} />);
}

export default Component;
