import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/q/qgsvjdb_b.css';
import '../../css/b/bsv46ve4w.css';
import '../../css/c/cqs98l-bo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="qgsvjdb_b"/><path class="bsv46ve4w"/><path class="cqs98l-bo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:line-arrow-right-broken"} {...others} />);
}

export default Component;
