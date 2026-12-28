import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vizirhc_r.css';
import '../../css/f/f8yvg6fch.css';
import '../../css/z/zaosl5byf.css';
import '../../css/v/ve62vjbei.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="vizirhc_r"/><path class="f8yvg6fch"/><path class="zaosl5byf"/><path class="ve62vjbei"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:ae-1x1"} {...others} />);
}

export default Component;
