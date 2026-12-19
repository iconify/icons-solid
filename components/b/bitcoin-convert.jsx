import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/drw5esgth.css';
import '../../css/i/i1hv5gbts.css';
import '../../css/b/b8uz8ji2u.css';
import '../../css/y/y5l49mb2y.css';
import '../../css/u/ut9-2ub9b.css';
import '../../css/f/ffj52ebhb.css';
import '../../css/p/pa135qb4u.css';
import '../../css/n/nyg6hrbph.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="drw5esgth"/><path class="i1hv5gbts"/><path class="b8uz8ji2u"/><path class="y5l49mb2y"/><path class="ut9-2ub9b"/><path class="ffj52ebhb"/><path class="pa135qb4u"/><path class="nyg6hrbph"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bitcoin-convert"} {...others} />);
}

export default Component;
