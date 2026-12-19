import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/afa0koy8u.css';
import '../../css/x/x2w0y-gqw.css';
import '../../css/c/cj-iujbqd.css';
import '../../css/o/olnljib5l.css';
import '../../css/o/ohrh9bc8g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="afa0koy8u"/><path class="x2w0y-gqw"/><path class="cj-iujbqd"/><path class="olnljib5l"/><path class="ohrh9bc8g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:cards-twotone"} {...others} />);
}

export default Component;
