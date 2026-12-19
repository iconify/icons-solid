import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/o3knpvbvp.css';
import '../../css/a/ad0__cccj.css';
import '../../css/g/gq578fbwh.css';
import '../../css/g/g141dwy4f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="o3knpvbvp"/><path class="ad0__cccj"/><path class="gq578fbwh"/><path class="g141dwy4f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:trontron-trx-bold"} {...others} />);
}

export default Component;
