import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/a/a3l3525by.css';
import '../../css/p/pfqml9bkw.css';
import '../../css/c/cag7rps3h.css';
import '../../css/u/uext5rf5o.css';
import '../../css/r/r8on--bfx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG6g3H1dJz" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="a3l3525by"/><path class="pfqml9bkw"/></mask></defs><g mask="url(#SVG6g3H1dJz)"><path class="cag7rps3h"/></g><path class="uext5rf5o"/><path class="r8on--bfx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:send-to-back"} {...others} />);
}

export default Component;
