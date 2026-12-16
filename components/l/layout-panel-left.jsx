import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/f/fp86zkb2i.css';
import '../../css/v/vi9-mnb7h.css';
import '../../css/a/aajngcbkq.css';
import '../../css/l/l9e1ic8-o.css';
import '../../css/t/tlwaqzrxr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="fp86zkb2i wm-shadow"/><path class="vi9-mnb7h wm-shadow"/><path class="aajngcbkq"/><path class="l9e1ic8-o"/><path class="tlwaqzrxr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:layout-panel-left"} {...others} />);
}

export default Component;
