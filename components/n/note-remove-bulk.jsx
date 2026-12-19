import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fdzt86qqp.css';
import '../../css/y/y4d-2958j.css';
import '../../css/x/x7glhjbki.css';
import '../../css/g/ge_lfulnq.css';
import '../../css/e/ezvohzz3b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="fdzt86qqp"/><path class="y4d-2958j"/><path class="x7glhjbki"/><path class="ge_lfulnq"/><path class="ezvohzz3b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:note-remove-bulk"} {...others} />);
}

export default Component;
