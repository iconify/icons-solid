import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qor5rjb4q.css';
import '../../css/w/wq7nj-bvz.css';
import '../../css/g/gz51hshvx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="qor5rjb4q"/><path class="wq7nj-bvz"/><path class="gz51hshvx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"hugeicons:mail-at-sign-01"} {...others} />);
}

export default Component;
