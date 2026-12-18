import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fzxlvec4f.css';
import '../../css/t/t8ij8qvnp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fzxlvec4f"/><line x1="12" x2="12" y1="2.75" y2="4.5"/><path class="t8ij8qvnp"/><line x1="5" x2="19" y1="15.5" y2="15.5"/><line x1="2.75" x2="21.25" y1="20.5" y2="20.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pavilion"} {...others} />);
}

export default Component;
