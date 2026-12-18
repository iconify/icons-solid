import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/skrtrwb5f.css';
import '../../css/j/j0bgkbcih.css';
import '../../css/y/yd5prybti.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="skrtrwb5f"/><path class="j0bgkbcih"/><line x1="7" x2="9.75" y1="6.75" y2="6.75"/><line x1="13" x2="15.75" y1="6.75" y2="6.75"/><path class="yd5prybti"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bicycle-lock"} {...others} />);
}

export default Component;
