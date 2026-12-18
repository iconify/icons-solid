import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/z7yp-acim.css';
import '../../css/z/zd7yg2u9t.css';
import '../../css/n/nsgtrg_bm.css';
import '../../css/y/y05m21_-c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="z7yp-acim"/><circle class="zd7yg2u9t"/><path class="nsgtrg_bm"/><circle class="y05m21_-c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hibiscus"} {...others} />);
}

export default Component;
