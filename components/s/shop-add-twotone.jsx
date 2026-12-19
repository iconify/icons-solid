import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vjxgltbbp.css';
import '../../css/y/y5tkblbme.css';
import '../../css/u/u2172kxkx.css';
import '../../css/b/bq790ga9b.css';
import '../../css/s/s1sa7t1bn.css';
import '../../css/p/p1vfobw8h.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/b/b-qxs5tng.css';
import '../../css/u/u-y-_sfcr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vjxgltbbp"/><path class="y5tkblbme"/><path class="u2172kxkx"/><path class="bq790ga9b"/><path class="s1sa7t1bn"/><path class="p1vfobw8h"/><g class="fj-6xh4wb"><path class="b-qxs5tng"/><path class="u-y-_sfcr"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:shop-add-twotone"} {...others} />);
}

export default Component;
