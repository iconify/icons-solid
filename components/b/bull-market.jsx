import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hypz67boa.css';
import '../../css/y/y4u-o7bze.css';
import '../../css/d/d49t-hbnv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hypz67boa"/><circle class="y4u-o7bze"/><circle class="d49t-hbnv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bull-market"} {...others} />);
}

export default Component;
