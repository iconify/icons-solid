import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/oivtx-b9j.css';
import '../../css/k/khrau_bum.css';
import '../../css/b/b9b19ub-t.css';
import '../../css/b/bq5gk6b1h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="oivtx-b9j"/><path class="khrau_bum"/><path class="b9b19ub-t"/><path class="bq5gk6b1h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ranking-support-like-question-twotone"} {...others} />);
}

export default Component;
