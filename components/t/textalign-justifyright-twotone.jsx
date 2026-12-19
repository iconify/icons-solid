import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bdpfgcbhf.css';
import '../../css/f/fku5dxfsj.css';
import '../../css/x/xcja4qb9i.css';
import '../../css/q/q9be_p_mu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bdpfgcbhf"/><path class="fku5dxfsj"/><path class="xcja4qb9i"/><path class="q9be_p_mu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:textalign-justifyright-twotone"} {...others} />);
}

export default Component;
