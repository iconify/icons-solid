import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/d44x_bc9y.css';
import '../../css/w/wljp1obdf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="d44x_bc9y"/><path class="wljp1obdf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:smart-reply"} {...others} />);
}

export default Component;
