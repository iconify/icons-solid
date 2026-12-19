import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/ob6htk56b.css';
import '../../css/a/aj72ruwua.css';
import '../../css/v/v8_eyvo5v.css';
import '../../css/g/ge_lfulnq.css';
import '../../css/e/ezvohzz3b.css';
import '../../css/x/x7glhjbki.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ob6htk56b"/><path class="aj72ruwua"/><path class="v8_eyvo5v"/><path class="ge_lfulnq"/><path class="ezvohzz3b"/><path class="x7glhjbki"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:stickynote-bulk"} {...others} />);
}

export default Component;
