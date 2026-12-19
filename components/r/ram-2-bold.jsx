import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bfy9gac_p.css';
import '../../css/t/ty_bd8bem.css';
import '../../css/h/hcwc1ybes.css';
import '../../css/f/fn4c727-b.css';
import '../../css/v/vsay-ebyc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="bfy9gac_p"/><path class="ty_bd8bem"/><path class="hcwc1ybes"/><path class="fn4c727-b"/><path class="vsay-ebyc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ram-2-bold"} {...others} />);
}

export default Component;
