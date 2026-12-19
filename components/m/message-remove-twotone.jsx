import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/r/r9da3qbvt.css';
import '../../css/z/z3393ccni.css';
import '../../css/l/lms85db7u.css';
import '../../css/h/h97al69-f.css';
import '../../css/g/gqmipd94t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="r9da3qbvt"/><path class="z3393ccni"/><path class="lms85db7u"/><path class="h97al69-f"/><path class="gqmipd94t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:message-remove-twotone"} {...others} />);
}

export default Component;
