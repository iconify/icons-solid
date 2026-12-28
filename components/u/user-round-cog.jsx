import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/js-6tyb7e.css';
import '../../css/r/r2woddkxu.css';
import '../../css/a/a3-shr0-o.css';
import '../../css/i/ioymjibtb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="js-6tyb7e"/><path class="r2woddkxu"/><path class="a3-shr0-o"/><path class="ioymjibtb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:user-round-cog"} {...others} />);
}

export default Component;
