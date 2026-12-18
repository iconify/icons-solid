import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/aj6v90bht.css';
import '../../css/r/rqooiybho.css';
import '../../css/f/fzcplrb2m.css';
import '../../css/u/us5argbuy.css';
import '../../css/d/dp8pzwbuh.css';
import '../../css/n/np4isibdx.css';
import '../../css/l/l1ekfetle.css';
import '../../css/h/hy2-c3bpp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="aj6v90bht"/><path class="rqooiybho"/><circle class="fzcplrb2m"/><circle class="us5argbuy"/><circle class="dp8pzwbuh"/><circle class="np4isibdx"/><circle class="l1ekfetle"/><path class="hy2-c3bpp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:dandelion"} {...others} />);
}

export default Component;
