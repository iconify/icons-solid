import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/t5237i2de.css';
import '../../css/n/nrhcfubdb.css';
import '../../css/d/db-o_7kdu.css';
import '../../css/h/hn2655bsd.css';
import '../../css/n/nyc05vpis.css';
import '../../css/a/a8rjp6bph.css';
import '../../css/z/zbzvud4ef.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="t5237i2de"/><path class="nrhcfubdb"/><path class="db-o_7kdu"/><path class="hn2655bsd"/><path class="nyc05vpis"/><path class="a8rjp6bph"/><path class="zbzvud4ef"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:math"} {...others} />);
}

export default Component;
