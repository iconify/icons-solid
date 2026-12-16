import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/m/m7whhdp2r.css';
import '../../css/q/qesj9notq.css';
import '../../css/x/xam04jaun.css';
import '../../css/l/lpz427lly.css';
import '../../css/c/cqft36b0l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="m7whhdp2r wm-shadow"/><path class="qesj9notq wm-shadow"/><path class="xam04jaun"/><path class="lpz427lly"/><path class="cqft36b0l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:hard-hat"} {...others} />);
}

export default Component;
