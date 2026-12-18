import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/naol9jbrf.css';
import '../../css/t/t-hqg6rof.css';
import '../../css/k/k05evjbyu.css';
import '../../css/m/m8kqzfu0t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="naol9jbrf"/><path class="t-hqg6rof"/><rect class="k05evjbyu"/><path class="m8kqzfu0t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:film-negative"} {...others} />);
}

export default Component;
