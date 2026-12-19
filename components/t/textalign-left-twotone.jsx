import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kaneucc_s.css';
import '../../css/x/xd2okf5_r.css';
import '../../css/x/xcja4qb9i.css';
import '../../css/u/un9xd1qen.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kaneucc_s"/><path class="xd2okf5_r"/><path class="xcja4qb9i"/><path class="un9xd1qen"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:textalign-left-twotone"} {...others} />);
}

export default Component;
