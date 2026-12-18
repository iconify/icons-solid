import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/p1q4npdbe.css';
import '../../css/m/mdx0kigzv.css';
import '../../css/f/fhw31vw1p.css';
import '../../css/a/awdxadc2k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="p1q4npdbe"/><path class="mdx0kigzv"/><path class="fhw31vw1p"/><path class="awdxadc2k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:sd-card"} {...others} />);
}

export default Component;
