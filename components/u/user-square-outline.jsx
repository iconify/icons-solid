import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/na4q1eu6t.css';
import '../../css/x/xs7v6bcbh.css';
import '../../css/n/n7jebibmz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="na4q1eu6t"/><path class="xs7v6bcbh"/><path class="n7jebibmz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:user-square-outline"} {...others} />);
}

export default Component;
