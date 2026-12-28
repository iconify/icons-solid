import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/f/f5uuaabkt.css';
import '../../css/l/lshftp7_l.css';
import '../../css/q/qjk0etbyu.css';
import '../../css/r/rsetn2lof.css';
import '../../css/a/a95e85vlb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGYinbkd8K" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="f5uuaabkt"/></mask></defs><g mask="url(#SVGYinbkd8K)"><path class="lshftp7_l"/></g><g mask="url(#SVGYinbkd8K)"><path class="qjk0etbyu"/></g><g mask="url(#SVGYinbkd8K)"><path class="rsetn2lof"/></g><path class="a95e85vlb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:lasso-select"} {...others} />);
}

export default Component;
