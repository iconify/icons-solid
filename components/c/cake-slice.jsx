import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/e/e4g-xabfu.css';
import '../../css/d/dydi0p8fh.css';
import '../../css/t/tq-9i_bcl.css';
import '../../css/a/abozjpb7b.css';
import '../../css/q/ql6akpb9f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="e4g-xabfu wm-shadow"/><path class="dydi0p8fh wm-shadow"/><path class="tq-9i_bcl"/><path class="abozjpb7b"/><path class="ql6akpb9f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:cake-slice"} {...others} />);
}

export default Component;
