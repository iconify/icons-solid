import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/clwqk5bkm.css';
import '../../css/f/feuzsibfy.css';
import '../../css/d/d25g42b8f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="clwqk5bkm"/><path class="feuzsibfy"/><circle class="d25g42b8f"/><line x1="7.93" x2="9.75" y1="10.55" y2="10"/><line x1="16.07" x2="14.25" y1="10.55" y2="10"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hair-straightener"} {...others} />);
}

export default Component;
