import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/m48dmlbyk.css';
import '../../css/c/c_s_b_b4w.css';
import '../../css/w/wauecpb9m.css';
import '../../css/t/t-fphgwfo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="m48dmlbyk"/><path class="c_s_b_b4w"/><path class="wauecpb9m"/><path class="t-fphgwfo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:star-2-outline"} {...others} />);
}

export default Component;
