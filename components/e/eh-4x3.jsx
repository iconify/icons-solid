import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tgrq921at.css';
import '../../css/d/dwdj3_b_r.css';
import '../../css/m/ma4qthref.css';
import '../../css/o/odyitri7w.css';
import '../../css/k/k1solccst.css';
import '../../css/f/fogbxi2nh.css';
import '../../css/o/oa5ui2mdz.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="tgrq921at"/><path class="dwdj3_b_r"/><path class="ma4qthref"/><path class="odyitri7w"/><circle transform="translate(148.8)scale(.94)" class="k1solccst"/><circle transform="translate(148.8)scale(.94)" class="fogbxi2nh"/><path class="oa5ui2mdz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:eh-4x3"} {...others} />);
}

export default Component;
