import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/y4bk6ebwq.css';
import '../../css/m/m80kmccgb.css';
import '../../css/r/rdyzrmbis.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="y4bk6ebwq"/><path class="m80kmccgb"/><path class="rdyzrmbis"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:dollar-circle-bold"} {...others} />);
}

export default Component;
