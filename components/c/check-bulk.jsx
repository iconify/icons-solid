import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ag-1enbvw.css';
import '../../css/w/wr232yb7i.css';
import '../../css/f/f7l2tpb5v.css';
import '../../css/r/r0ucq9bxk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ag-1enbvw"/><path class="wr232yb7i"/><path class="f7l2tpb5v"/><path class="r0ucq9bxk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:check-bulk"} {...others} />);
}

export default Component;
