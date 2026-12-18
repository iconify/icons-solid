import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/buje1z3at.css';
import '../../css/i/io9h_tbyd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="buje1z3at"/><path class="io9h_tbyd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:close-large"} {...others} />);
}

export default Component;
