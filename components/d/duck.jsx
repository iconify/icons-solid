import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lwa84c-4g.css';
import '../../css/p/pokmqfbiq.css';
import '../../css/e/e11t4sd1u.css';
import '../../css/d/d813vbbyi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lwa84c-4g"/><path class="pokmqfbiq"/><circle class="e11t4sd1u"/><path class="d813vbbyi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:duck"} {...others} />);
}

export default Component;
