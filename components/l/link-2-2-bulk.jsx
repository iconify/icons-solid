import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gftl0oc6a.css';
import '../../css/b/bgjfixb9a.css';
import '../../css/a/aodvjxrix.css';
import '../../css/j/j4wzo6bsw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="gftl0oc6a"/><path class="bgjfixb9a"/><path class="aodvjxrix"/><path class="j4wzo6bsw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:link-2-2-bulk"} {...others} />);
}

export default Component;
