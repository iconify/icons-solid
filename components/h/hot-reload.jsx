import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u99ujhb9d.css';
import '../../css/h/hm1dg8bft.css';
import '../../css/z/ze8ere4hv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u99ujhb9d"/><path class="hm1dg8bft"/><path class="ze8ere4hv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hot-reload"} {...others} />);
}

export default Component;
