import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dbhn0gb5d.css';
import '../../css/x/x_f-76b_c.css';
import '../../css/v/vregplb1p.css';
import '../../css/z/zwudznxbz.css';
import '../../css/f/f8wkbybjm.css';
import '../../css/m/meg8w3cng.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dbhn0gb5d"/><path class="x_f-76b_c"/><path class="vregplb1p"/><path class="zwudznxbz"/><path class="f8wkbybjm"/><path class="meg8w3cng"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:candlesticks-vertical"} {...others} />);
}

export default Component;
