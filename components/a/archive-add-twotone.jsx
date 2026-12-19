import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/u/u04-kfb0b.css';
import '../../css/a/ax-czneff.css';
import '../../css/f/f_lg2lbcd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><g class="fj-6xh4wb"><path class="u04-kfb0b"/><path class="ax-czneff"/></g><path class="f_lg2lbcd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:archive-add-twotone"} {...others} />);
}

export default Component;
