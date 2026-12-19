import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zicdxebcx.css';
import '../../css/c/cq3bkxb-u.css';
import '../../css/t/t--s3bbzz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zicdxebcx"/><path class="cq3bkxb-u"/><path class="t--s3bbzz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:text-block-broken"} {...others} />);
}

export default Component;
