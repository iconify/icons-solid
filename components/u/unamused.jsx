import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/l/lym1gcc5x.css';
import '../../css/u/ug-jw4xnp.css';
import '../../css/n/nfmnqebwv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="m4l-9ybuj"/><line x1="7" x2="11" y1="9.25" y2="9.25"/><circle class="lym1gcc5x"/><line x1="13" x2="17" y1="9.25" y2="9.25"/><circle class="ug-jw4xnp"/><path class="nfmnqebwv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:unamused"} {...others} />);
}

export default Component;
