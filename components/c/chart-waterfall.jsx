import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/z/zbz4ekbcs.css';
import '../../css/l/lujdzoqdx.css';
import '../../css/p/psss0jqnb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="wm-shadow zbz4ekbcs"/><path class="lujdzoqdx wm-shadow"/><path class="psss0jqnb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:chart-waterfall"} {...others} />);
}

export default Component;
