import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ag-1enbvw.css';
import '../../css/e/exsh3yy9h.css';
import '../../css/f/f7l2tpb5v.css';
import '../../css/y/y5ff2ysip.css';
import '../../css/t/t7_f1lw2h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ag-1enbvw"/><path class="exsh3yy9h"/><path class="f7l2tpb5v"/><path class="y5ff2ysip"/><path class="t7_f1lw2h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:password-check-bulk"} {...others} />);
}

export default Component;
