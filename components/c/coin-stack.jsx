import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gshhg9z4j.css';
import '../../css/y/ya7b5bbvz.css';
import '../../css/i/i-n_isbuh.css';
import '../../css/o/orjx4sbmd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="gshhg9z4j"/><rect class="ya7b5bbvz"/><rect class="i-n_isbuh"/><rect class="orjx4sbmd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:coin-stack"} {...others} />);
}

export default Component;
